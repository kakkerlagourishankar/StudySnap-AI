/*
  exportUtils.js
  --------------
  Functions to export summary, MCQs, and flashcards as text files.
*/

// Download a string as a file
export const downloadTextFile = (content, filename, mimeType = 'text/plain') => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

// Export summary as a text file
export const exportSummary = (summary) => {
  if (!summary) return;

  let content = `STUDY SNAP - EXAM SUMMARY\n`;
  content += `Title: ${summary.title || 'Untitled'}\n`;
  content += `Pages: ${summary.pageCount || 0} | Words: ${summary.wordCount || 0} | Reading Time: ${summary.readingTime || 0} min\n`;
  content += `\n================ SUMMARY ================\n\n`;
  content += `${summary.summary || 'No summary available.'}\n\n`;

  content += `================ KEY POINTS ================\n\n`;
  (summary.keyPoints || []).forEach((point, index) => {
    content += `${index + 1}. ${point}\n`;
  });
  content += `\n`;

  content += `================ DEFINITIONS ================\n\n`;
  (summary.definitions || []).forEach((def) => {
    content += `${def.term}: ${def.meaning}\n\n`;
  });

  content += `================ FORMULAS ================\n\n`;
  (summary.formulas || []).forEach((formula) => {
    content += `${formula}\n`;
  });

  downloadTextFile(content, `${summary.title || 'summary'}-notes.txt`);
};

// Export MCQs as a text file
export const exportMcqs = (summary) => {
  if (!summary || !summary.mcqs) return;

  let content = `STUDY SNAP - MCQs\n`;
  content += `Title: ${summary.title || 'Untitled'}\n\n`;

  summary.mcqs.forEach((mcq, index) => {
    content += `Q${index + 1}. ${mcq.question}\n`;
    mcq.options.forEach((opt, i) => {
      content += `   ${String.fromCharCode(65 + i)}. ${opt}\n`;
    });
    content += `   Answer: ${mcq.correctAnswer}\n`;
    content += `   Explanation: ${mcq.explanation}\n\n`;
  });

  downloadTextFile(content, `${summary.title || 'summary'}-mcqs.txt`);
};

// Export flashcards as a text file
export const exportFlashcards = (summary) => {
  if (!summary || !summary.flashcards) return;

  let content = `STUDY SNAP - FLASHCARDS\n`;
  content += `Title: ${summary.title || 'Untitled'}\n\n`;

  summary.flashcards.forEach((card, index) => {
    content += `Card ${index + 1}\n`;
    content += `Front: ${card.front}\n`;
    content += `Back: ${card.back}\n\n`;
  });

  downloadTextFile(content, `${summary.title || 'summary'}-flashcards.txt`);
};

// Trigger browser print dialog
export const printPage = () => {
  window.print();
};
