/*
  Summary.js
  ----------
  Mongoose model for storing generated AI summaries.
  Each summary belongs to a user and stores the original
  file info plus the AI-generated content.
*/

const mongoose = require('mongoose');

const mcqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: { type: [String], required: true },
  correctAnswer: { type: String, required: true },
  explanation: { type: String, required: true }
});

const flashcardSchema = new mongoose.Schema({
  front: { type: String, required: true },
  back: { type: String, required: true }
});

const summarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      default: 'Untitled Summary'
    },
    originalFileName: {
      type: String,
      required: true
    },
    fileSize: {
      type: Number
    },
    pageCount: {
      type: Number
    },
    wordCount: {
      type: Number
    },
    readingTime: {
      type: Number // in minutes
    },
    summary: {
      type: String,
      default: ''
    },
    keyPoints: {
      type: [String],
      default: []
    },
    definitions: {
      type: [{ term: String, meaning: String }],
      default: []
    },
    formulas: {
      type: [String],
      default: []
    },
    mcqs: {
      type: [mcqSchema],
      default: []
    },
    flashcards: {
      type: [flashcardSchema],
      default: []
    },
    isFavorite: {
      type: Boolean,
      default: false
    },
    tags: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

// Index for searching a user's summaries by title or summary text
summarySchema.index({ user: 1, title: 'text', summary: 'text' });

module.exports = mongoose.model('Summary', summarySchema);
