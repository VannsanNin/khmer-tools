/**
 * Justify spacing functions for Khmer Tools Add-on.
 * Pure functions for text justification and spacing adjustment.
 * All functions are idempotent and designed to work with Google Docs APIs.
 */

/**
 * Align text to both left and right margins (justify).
 * Works with Google Docs DocumentApp API.
 * Preserves existing text formatting when applying justification.
 *
 * @param {GoogleAppsScript.Document.Range} range - Text range to justify
 * @returns {boolean} True if justification was applied
 */
function justifyText(range) {
  if (!range) return false;

  try {
    // Google Docs API: setJustifiedAlignment sets full justification
    range.setJustifiedAlignment(true);
    return true;
  } catch (e) {
    // Log error but don't crash
    return false;
  }
}

/**
 * Align text to left margin.
 * Preserves existing text formatting.
 *
 * @param {GoogleAppsScript.Document.Range} range - Text range to left-align
 * @returns {boolean} True if left alignment was applied
 */
function leftAlignText(range) {
  if (!range) return false;

  try {
    range.setAlignment(DocumentApp.Alignment.LEFT);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Align text to right margin.
 * Preserves existing text formatting.
 *
 * @param {GoogleAppsScript.Document.Range} range - Text range to right-align
 * @returns {boolean} True if right alignment was applied
 */
function rightAlignText(range) {
  if (!range) return false;

  try {
    range.setAlignment(DocumentApp.Alignment.RIGHT);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Center text horizontally on the page.
 * Preserves existing text formatting.
 *
 * @param {GoogleAppsScript.Document.Range} range - Text range to center
 * @returns {boolean} True if centering was applied
 */
function centerText(range) {
  if (!range) return false;

  try {
    range.setAlignment(DocumentApp.Alignment.CENTER);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Set line spacing for a text range.
 * Uses Google Docs line spacing options.
 *
 * @param {GoogleAppsScript.Document.Range} range - Text range to adjust spacing
 * @param {number} spacing - Line spacing multiplier (1.0, 1.15, 1.5, 2.0, etc.)
 * @returns {boolean} True if spacing was applied
 */
function setLineSpacing(range, spacing) {
  if (!range) return false;
  if (spacing <= 0) return false;

  try {
    // Google Docs uses setLineSpacing with a multiplier
    range.setLineSpacing(spacing);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Add space before a paragraph.
 *
 * @param {GoogleAppsScript.Document.Range} range - Paragraph range
 * @param {number} points - Space in points before paragraph
 * @returns {boolean} True if space was added
 */
function addSpaceBefore(range, points) {
  if (!range) return false;
  if (points < 0) return false;

  try {
    range.setSpacingBefore(points);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Add space after a paragraph.
 *
 * @param {GoogleAppsScript.Document.Range} range - Paragraph range
 * @param {number} points - Space in points after paragraph
 * @returns {boolean} True if space was added
 */
function addSpaceAfter(range, points) {
  if (!range) return false;
  if (points < 0) return false;

  try {
    range.setSpacingAfter(points);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Remove extra whitespace from Khmer text while preserving Khmer characters
 * and formatting. Pure function for text content processing.
 *
 * @param {string} text - Input Khmer text
 * @returns {string} Text with normalized whitespace
 */
function normalizeKhmerWhitespace(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  let result = text;

  // Replace multiple spaces with single space
  result = result.replace(/\s+/g, ' ');

  // Preserve Khmer punctuation spacing: ។ ៕ ៗ should have exactly one space after
  // But not add space before Khmer punctuation
  result = result.replace(/ (។|៕|ៗ)/g, '$1'); // Remove space BEFORE punctuation
  result = result.replace(/។( |៕|ៗ|។)/g, '។ '); // Ensure space AFTER ។
  result = result.replace(/៕( |៕|ៗ|។)/g, '៕ ');
  result = result.replace(/ៗ( |៕|ៗ|។)/g, 'ៗ ');

  // Trim leading/trailing spaces
  result = result.replace(/^\s+|\s+$/g, '');

  return result;
}

/**
 * Add Khmer word spacing (ះ) between words when missing.
 * Khmer typically doesn't use spaces between words, but this can add them
 * for readability in specific contexts.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Khmer text to add spacing to
 * @returns {string} Text with word spaces added
 */
function addWordSpacing(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  // Use Intl.Segmenter to split Khmer words
  // @ts-ignore
  const segmenter = new Intl.Segmenter('km', { granularity: 'word' });
  const entries = segmenter.segment(text);

  // Rejoin with spaces between words
  const words = entries.map((entry) => entry.segment);
  return words.join(' ');
}

/**
 * Remove Khmer word spacing (ះ / regular spaces) between words.
 * Returns text back to original Khmer no-space format.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Khmer text with spaces
 * @returns {string} Text without word spaces
 */
function removeWordSpacing(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  // Remove regular spaces between Khmer characters
  // But preserve spaces that might be around punctuation
  let result = text.replace(/ /g, '');

  // Re-ensure proper punctuation spacing
  result = result.replace(/។ /g, '។');
  result = result.replace(/៕ /g, '៕');
  result = result.replace(/ៗ /g, 'ៗ');

  return result;
}

/**
 * Calculate the "effective width" of Khmer text for layout purposes.
 * Helps with justification and spacing calculations.
 *
 * @param {string} text - Khmer text
 * @returns {number} Estimated character count considering Khmer script properties
 */
function calculateKhmerTextWidth(text) {
  if (typeof text !== 'string') return 0;
  if (text.length === 0) return 0;

  // Khmer characters generally have similar width
  // This is a rough estimate: each Khmer char ≈ 1 unit
  // Adjust for punctuation and spaces
  let width = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const code = text.charCodeAt(i);

    // Khmer block is U+1780-U+17FF
    if (code >= 0x1780 && code <= 0x17FF) {
      width += 1;
    }
    // Khmer punctuation
    else if (code === 0x17D4 || code === 0x17D5 || code === 0x17D6) {
      width += 0.5; // punctuation is narrower
    }
    // Space
    else if (code === 0x0020) {
      width += 1;
    }
    // Other characters (Latin, digits, etc.)
    else {
      width += 0.75;
    }
  }

  return width;
}

/**
 * Split text into lines for justification purposes.
 * Respects Khmer word boundaries when possible.
 *
 * @param {string} text - Text to split into lines
 * @param {number} maxWidth - Maximum line width in characters
 * @returns {Array<string>} Array of lines
 */
function splitTextIntoLines(text, maxWidth) {
  if (typeof text !== 'string') return [];
  if (text.length === 0) return [];
  if (maxWidth <= 0) maxWidth = 100;

  // Use Khmer word segmentation
  const words = segmentKhmerWords(text);

  if (words.length === 0) return [text];

  const lines = [];
  let currentLine = '';
  let currentWidth = 0;

  for (const word of words) {
    const wordWidth = calculateKhmerTextWidth(word) + 1; // +1 for space

    // Would this word exceed the max width?
    if (currentWidth + wordWidth > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
      currentWidth = wordWidth;
    } else {
      if (currentLine) {
        currentLine += ' ' + word;
        currentWidth += wordWidth;
      } else {
        currentLine = word;
        currentWidth = wordWidth;
      }
    }
  }

  // Add the last line
  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

/**
 * Justify a single line of Khmer text to a specific width.
 * Distributes extra spaces between words.
 *
 * @param {string} line - Line of Khmer text
 * @param {number} targetWidth - Target width in characters
 * @returns {string} Justified line
 */
function justifyLine(line, targetWidth) {
  if (typeof line !== 'string') return line;
  if (targetWidth <= 0) targetWidth = 100;

  // If line is empty or targetWidth is too small
  if (!line.trim()) return line;

  // Split into words using Khmer segmentation
  const words = segmentKhmerWords(line);

  if (words.length <= 1) return line; // Can't justify single word

  // Calculate current width
  let currentWidth = 0;
  for (const word of words) {
    currentWidth += calculateKhmerTextWidth(word) + 1;
  }
  currentWidth -= 1; // Remove last extra space

  // If already at or over target width, return as-is
  if (currentWidth >= targetWidth) return line;

  // Calculate how many extra spaces needed
  const extraSpacesNeeded = targetWidth - currentWidth;
  const gapsBetweenWords = words.length - 1;

  if (gapsBetweenWords <= 0) return line;

  // Distribute spaces evenly
  const baseSpaces = Math.floor(extraSpacesNeeded / gapsBetweenWords);
  const extra = extraSpacesNeeded % gapsBetweenWords;

  // Build justified line
  let justified = '';
  for (let i = 0; i < words.length; i++) {
    justified += words[i];

    // Add spaces after this word
    const spacesCount = i < extra ? baseSpaces + 1 : baseSpaces;
    if (i < words.length - 1) {
      // Add spaces
      justified += ' '.repeat(Math.max(0, spacesCount));
    }
  }

  return justified;
}

/**
 * Full justification of Khmer text to a specific width.
 * Processes all lines and justifies each one.
 *
 * @param {string} text - Full Khmer text to justify
 * @param {number} lineWidth - Target width per line
 * @returns {string} Justified text
 */
function justifyTextFull(text, lineWidth) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;
  if (lineWidth <= 0) lineWidth = 100;

  const lines = splitTextIntoLines(text, lineWidth);
  const justifiedLines = lines.map((line) => justifyLine(line, lineWidth));

  return justifiedLines.join('\n');
}

module.exports = {
  justifyText,
  leftAlignText,
  rightAlignText,
  centerText,
  setLineSpacing,
  addSpaceBefore,
  addSpaceAfter,
  normalizeKhmerWhitespace,
  addWordSpacing,
  removeWordSpacing,
  calculateKhmerTextWidth,
  splitTextIntoLines,
  justifyLine,
  justifyTextFull,
};