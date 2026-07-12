/*
  summaryController.js
  --------------------
  The core controller of StudySnap.
  It handles:
  1. Receiving PDF uploads via multer
  2. Extracting text from PDF using pdf-parse
  3. Sending the text to Google Gemini API
  4. Parsing the AI response into summary, key points, MCQs, flashcards, etc.
  5. Saving the result to MongoDB
  6. Returning the result to the frontend
*/

const fs = require('fs');
const path = require('path');
const axios = require('axios');
const pdfParse = require('pdf-parse');
const Summary = require('../models/Summary');

// Gemini API configuration
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = "gemini-2.5-flash"; // Fast, large context, ideal for long PDFs
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

// Helper: estimate reading time in minutes (average 200 words per minute)
const calculateReadingTime = (wordCount) => {
  const minutes = Math.ceil(wordCount / 200);
  return minutes > 0 ? minutes : 1;
};

// Helper: build the prompt that we send to Gemini
const buildPrompt = (text) => {
  return `
You are an expert study assistant. Read the following extracted text from a PDF and generate a comprehensive exam preparation guide in VALID JSON format only.

Instructions:
1. Create a concise one-page exam summary (about 300-500 words).
2. List 10-15 important key points as an array of strings.
3. Extract 5-10 important definitions as objects with "term" and "meaning" fields.
4. Extract important formulas if present, as an array of strings. If none, return an empty array.
5. Create exactly 10 multiple-choice questions (MCQs). Each MCQ must have "question", "options" (array of 4 strings), "correctAnswer" (exact string matching one option), and "explanation".
6. Create exactly 20 flashcards. Each flashcard must have "front" (question/concept) and "back" (answer).

Return ONLY a JSON object. Do not wrap in markdown code blocks. Do not add explanations outside the JSON.

Required JSON structure:
{
  "summary": "string",
  "keyPoints": ["string", ...],
  "definitions": [{"term": "string", "meaning": "string"}, ...],
  "formulas": ["string", ...],
  "mcqs": [{"question": "string", "options": ["a", "b", "c", "d"], "correctAnswer": "a", "explanation": "string"}, ...],
  "flashcards": [{"front": "string", "back": "string"}, ...]
}

PDF TEXT:
${text}
  `.trim();
};

// Helper: safely extract JSON from a Gemini response string
const extractJsonFromText = (text) => {
  try {
    // Try direct JSON parse first
    return JSON.parse(text);
  } catch (e) {
    // Try extracting from markdown code blocks (```json ... ```)
    const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (match) {
      try {
        return JSON.parse(match[1]);
      } catch (innerErr) {
        // continue
      }
    }
    // Try finding the first { and last }
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(text.substring(firstBrace, lastBrace + 1));
      } catch (innerErr2) {
        // continue
      }
    }
    throw new Error('Gemini response could not be parsed as JSON.');
  }
};

// Helper: validate and normalize the AI output
const normalizeAiOutput = (data) => {
  return {
    summary: typeof data.summary === 'string' ? data.summary.trim() : '',
    keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints.filter((p) => typeof p === 'string') : [],
    definitions: Array.isArray(data.definitions)
      ? data.definitions.filter((d) => d && d.term && d.meaning)
      : [],
    formulas: Array.isArray(data.formulas) ? data.formulas.filter((f) => typeof f === 'string') : [],
    mcqs: Array.isArray(data.mcqs)
      ? data.mcqs.filter(
          (m) =>
            m &&
            m.question &&
            Array.isArray(m.options) &&
            m.options.length === 4 &&
            m.correctAnswer &&
            m.explanation
        )
      : [],
    flashcards: Array.isArray(data.flashcards)
      ? data.flashcards.filter((f) => f && f.front && f.back)
      : []
  };
};

// Main controller: upload PDF and generate summary
const uploadAndSummarize = async (req, res) => {
  // req.file is provided by multer middleware
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No PDF file uploaded. Please upload a PDF.'
    });
  }

  const filePath = req.file.path;
  const originalFileName = req.file.originalname;
  const fileSize = req.file.size;

  try {
    // Read the uploaded PDF file
    const pdfBuffer = fs.readFileSync(filePath);

    // Extract text and metadata using pdf-parse
    let pdfData;
    try {
      pdfData = await pdfParse(pdfBuffer);
    } catch (parseErr) {
      // Clean up the uploaded file before returning error
      fs.unlinkSync(filePath);
      return res.status(400).json({
        success: false,
        message: 'Failed to parse PDF. It may be corrupted or password-protected.'
      });
    }

    // Check if PDF is empty (no text)
    if (!pdfData.text || pdfData.text.trim().length === 0) {
      fs.unlinkSync(filePath);
      return res.status(400).json({
        success: false,
        message: 'PDF appears to be empty or contains only scanned images. Please upload a text-based PDF.'
      });
    }

    const extractedText = pdfData.text.trim();
    const pageCount = pdfData.numpages || 0;

    // Word count of the original extracted text
    const wordCount = extractedText.split(/\s+/).length;

    // Reading time estimate
    const readingTime = calculateReadingTime(wordCount);

    // Truncate if the text is extremely long to avoid token limits and cost
    // Gemini 1.5 Flash supports large context, but we keep a safe limit.
    const MAX_CHARS = 80000;
    const textForAi = extractedText.length > MAX_CHARS
      ? extractedText.slice(0, MAX_CHARS) + '\n\n[Content truncated due to length]'
      : extractedText;

    if (!GEMINI_API_KEY) {
      fs.unlinkSync(filePath);
      return res.status(500).json({
        success: false,
        message: 'Gemini API key is missing. Please configure GEMINI_API_KEY in server/.env.'
      });
    }

    // Call Gemini API
    let aiOutput;
    try {
      const response = await axios.post(
        GEMINI_URL,
        {
          contents: [
            {
              parts: [{ text: buildPrompt(textForAi) }]
            }
          ]
        },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 60000 // 60 seconds timeout
        }
      );

      // Extract text from Gemini response
      const candidates = response.data?.candidates;
      if (!candidates || candidates.length === 0) {
        throw new Error('No response from Gemini AI.');
      }

      const responseText = candidates[0]?.content?.parts?.[0]?.text || '';
      if (!responseText) {
        throw new Error('Empty response from Gemini AI.');
      }

      // Parse the JSON response
      const parsedData = extractJsonFromText(responseText);
      aiOutput = normalizeAiOutput(parsedData);
    } catch (geminiErr) {
      console.log("========== GEMINI ERROR ==========");
      console.log(geminiErr.response?.data);
      console.log(geminiErr.response?.status);
      console.log(geminiErr.message);
      console.log("=================================");
      fs.unlinkSync(filePath);
      return res.status(500).json({
        success: false,
        message: 'AI processing failed: ' + geminiErr.message
      });
    }

    // Save the summary to MongoDB
    const summary = await Summary.create({
      user: req.userId,
      title: originalFileName.replace(/\.pdf$/i, ''),
      originalFileName,
      fileSize,
      pageCount,
      wordCount,
      readingTime,
      summary: aiOutput.summary,
      keyPoints: aiOutput.keyPoints,
      definitions: aiOutput.definitions,
      formulas: aiOutput.formulas,
      mcqs: aiOutput.mcqs,
      flashcards: aiOutput.flashcards
    });

    // Delete the uploaded PDF after processing (optional, remove if you want to keep files)
    try {
      fs.unlinkSync(filePath);
    } catch (unlinkErr) {
      console.warn('Could not delete uploaded file:', unlinkErr.message);
    }

    // Send the generated summary back to the client
    res.status(201).json({
      success: true,
      message: 'Summary generated successfully',
      summary
    });
  } catch (err) {
    // Make sure file is removed even if unexpected error occurs
    try {
      fs.unlinkSync(filePath);
    } catch (e) {
      // ignore
    }

    res.status(500).json({
      success: false,
      message: 'Failed to generate summary: ' + err.message
    });
  }
};

module.exports = { uploadAndSummarize };
