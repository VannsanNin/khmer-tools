/**
 * Punctuation processing functions for Khmer Tools Add-on.
 * Pure functions for handling Khmer punctuation, including ។, ៕, ៗ, and ។ល។.
 * All functions are idempotent and can be run repeatedly without side effects.
 */

/**
 * Khmer punctuation definitions
 * @type {Object}
 */
const KhmerPunctuation = {
  SENTENCE_END: '។',
  PARAGRAPH_END: '៕',
  CLOSING: 'ៗ',
  SENTENCE_END_PAIR: '។ល។',
};

/**
 * Add Khmer sentence ending punctuation (។) if not present.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @returns {string} Text with sentence ending punctuation
 */
function addSentenceEnding(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return '។';

  // Check if already ends with ។ or ។ល។
  if (text.endsWith('។') || text.endsWith('។ល។')) {
    return text;
  }

  // Check if ends with other punctuation ៕ or ៗ
  if (text.endsWith('៕') || text.endsWith('ៗ')) {
    // Replace with ។
    return text.replace(/៕$/, '។').replace(/ៗ$/, '។');
  }

  return text + '។';
}

/**
 * Add Khmer paragraph ending punctuation (៕) if not present.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @returns {string} Text with paragraph ending punctuation
 */
function addParagraphEnding(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return '៕';

  // Check if already ends with ៕ or ។ល។
  if (text.endsWith('៕') || text.endsWith('។ល។')) {
    return text;
  }

  // Check if ends with other punctuation ។ or ៗ
  if (text.endsWith('។') || text.endsWith('ៗ')) {
    // Replace with ៕
    return text.replace(/។$/, '៕').replace(/ៗ$/, '៕');
  }

  return text + '៕';
}

/**
 * Add Khmer closing punctuation (ៗ) if not present.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @returns {string} Text with closing punctuation
 */
function addClosingPunctuation(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return 'ៗ';

  // Check if already ends with ៗ or ។ល។
  if (text.endsWith('ៗ') || text.endsWith('។ល។')) {
    return text;
  }

  // Check if ends with other punctuation ។ or ៕
  if (text.endsWith('។') || text.endsWith('៕')) {
    // Replace with ៗ
    return text.replace(/។$/, 'ៗ').replace(/៕$/, 'ៗ');
  }

  return text + 'ៗ';
}

/**
 * Normalize Khmer text punctuation to a consistent end mark.
 * Converts ។, ៕, ៗ to the specified target punctuation.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @param {string} target - Target punctuation ('។', '៕', or 'ៗ')
 * @returns {string} Text with normalized punctuation
 */
function normalizeToPunctuation(text, target = '។') {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return target;

  const validTargets = ['។', '៕', 'ៗ'];
  if (!validTargets.includes(target)) target = '។';

  // Check for combined ។ល។ first
  if (text.endsWith('។ល។')) {
    if (target === '។ល។') return text;
    // Convert ។ល។ to target
    if (target === '៕') return text.replace('។ល។', '៕');
    if (target === 'ៗ') return text.replace('។ល។', 'ៗ');
    return text.replace('។ល។', '។');
  }

  // Remove any existing ending and add target
  let result = text.replace(/[។៕ៗ]$/, ''); // Remove last punctuation
  return result + target;
}

/**
 * Standardize Khmer text ending.
 * Ensures all text segments in a document end with consistent punctuation.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @param {string} [ending='។'] - Desired ending punctuation
 * @returns {string} Text with standardized ending
 */
function standardizeEnding(text, ending = '។') {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return ending;

  const validEndings = ['។', '៕', 'ៗ'];
  if (!validEndings.includes(ending)) ending = '។';

  // If already has the correct ending, return as-is
  if (text.endsWith(ending) && !text.endsWith('។ល។')) {
    // Unless it's ។ល។ and we want ។ - in that case convert
    if (ending === '។' && text.endsWith('។ល។')) {
      return text.replace('។ល។', '។');
    }
    if (ending === '៕' && text.endsWith('។ល។')) {
      return text.replace('។ល។', '៕');
    }
    if (ending === 'ៗ' && text.endsWith('។ល។')) {
      return text.replace('។ល។', 'ៗ');
    }
    return text;
  }

  // Remove any existing Khmer ending
  let result = text.replace(/[។៕ៗ។ល។]+$/, '');

  // Add the desired ending
  // If ending is ។ and text previously had ។ល។, we keep just ។
  if (ending === '។' && result === text) {
    // Text didn't have any Khmer ending, add ។
    return result + '។';
  }

  return result + ending;
}

/**
 * Detect the current ending punctuation of Khmer text.
 *
 * @param {string} text - Text to check
 * @returns {string|null} Detected punctuation or null
 */
function detectEnding(text) {
  if (typeof text !== 'string') return null;
  if (text.length === 0) return null;

  // Check for combined ។ល។ first
  if (text.endsWith('។ល។')) return '។ល។';

  // Check individual punctuation marks
  if (text.endsWith('។')) return '។';
  if (text.endsWith('៕')) return '៕';
  if (text.endsWith('ៗ')) return 'ៗ';

  return null;
}

/**
 * Add missing Khmer punctuation to text that lacks it.
 * If text ends with Latin alphabet or Arabic digits, add ។.
 * If text already has Khmer punctuation, leave as-is (idempotent).
 *
 * @param {string} text - Input text
 * @returns {string} Text with Khmer punctuation added
 */
function ensureKhmerPunctuation(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return '។';

  // Check if text already ends with Khmer punctuation
  const currentEnding = detectEnding(text);

  if (currentEnding) {
    // Text already has Khmer punctuation, return as-is (idempotent)
    return text;
  }

  // Text doesn't have Khmer ending, add ។
  // But first check if text has meaningful content
  const trimmed = text.trim();
  if (trimmed.length === 0) return '។';

  return trimmed + '។';
}

/**
 * Clean up duplicate or inconsistent Khmer punctuation.
 * Ensures only one type of ending punctuation is present.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @returns {string} Text with cleaned punctuation
 */
function cleanInconsistentPunctuation(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  let result = text;

  // First ensure at least one kind of punctuation is present
  if (!/។|៕|ៗ|។ល។$/.test(result)) {
    result = result + '។';
  }

  // Normalize ។ល។ to individual ។ if it's at the end only
  // If the text has ។ល។, we preserve it as a valid ending
  // But if there are duplicates, remove them

  // Remove consecutive duplicate punctuation marks
  result = result.replace(/។។/g, '។');
  result = result.replace(/៕៕/g, '៕');
  result = result.replace(/ៗៗ/g, 'ៗ');

  // Ensure ។ល។ is preserved correctly
  // If we have text ending in ។។ល។, it should become ។ល។
  result = result.replace(/។។ល។/g, '។ល។');

  // Remove trailing whitespace
  result = result.replace(/\s+$/, '');

  return result;
}

/**
 * Convert Western-style sentence endings (. ! ?) to Khmer endings.
 * Useful for mixed-language documents.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @returns {string} Text with Khmer sentence endings
 */
function convertWesternToKhmerEnding(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  let result = text;

  // Replace . ! ? at end of string with ។
  // But only if the text doesn't already have Khmer punctuation
  if (!/។|៕|ៗ|។ល។$/.test(result)) {
    result = result.replace(/[.!?]+$/, '។');
  }

  // Replace . ! ? in middle of sentences (followed by space and capital)
  // This is more complex; for now, only handle end-of-string
  // We'll be conservative and only convert end punctuation

  return result;
}

/**
 * Batch process text items, applying a function to each.
 * Helps avoid Apps Script execution time limits.
 *
 * @param {Array<string>} items - Text items to process
 * @param {Function} handler - Function to apply to each item
 * @param {number} [batchSize=10] - Number of items per batch
 * @returns {Array<string>} Processed items
 */
function batchProcess(items, handler, batchSize = 10) {
  if (!Array.isArray(items)) return [handler(items)].filter(Boolean);
  if (typeof handler !== 'function') return items;

  const batches = createBatches(items, batchSize);
  const results = [];

  for (const batch of batches) {
    const batchResults = batch.map(handler);
    results.push(...batchResults);
  }

  return results;
}

/**
 * Create batches of items for processing.
 * Helps avoid Apps Script execution time limits by breaking work into chunks.
 *
 * @param {Array} items - Array of items to batch
 * @param {number} batchSize - Number of items per batch
 * @returns {Array<Array>} Array of batches
 */
function createBatches(items, batchSize) {
  if (batchSize <= 0) batchSize = 1;

  const batches = [];
  for (let i = 0; i < items.length; i += batchSize) {
    batches.push(items.slice(i, i + batchSize));
  }
  return batches;
}

/**
 * Validate that Khmer text has proper punctuation structure.
 * Returns an object with validation results.
 *
 * @param {string} text - Text to validate
 * @returns {Object} Validation result with isValid and messages
 */
function validateKhmerStructure(text) {
  if (typeof text !== 'string') return { isValid: false, message: 'Invalid input: not a string' };

  const messages = [];
  let isValid = true;

  if (text.length === 0) {
    return { isValid: true, message: 'Empty text is valid' };
  }

  // Check for Khmer characters
  const hasKhmer = /[\u1780-\u17FF]/.test(text);

  // Check for Khmer punctuation at end
  const ending = detectEnding(text);

  if (hasKhmer && !ending) {
    // Khmer text without ending punctuation
    isValid = false;
    messages.push('Khmer text detected but missing ending punctuation (។, ៕, or ៗ)');
  }

  // Check for duplicate punctuation
  if (/។។/.test(text) || /៕៕/.test(text) || /ៗៗ/.test(text)) {
    isValid = false;
    messages.push('Duplicate Khmer punctuation found');
  }

  // Check for combined ។ល។
  if (/។ល។/.test(text)) {
    // This is valid, but note it
    messages.push('Text uses combined ending ។ល។');
  }

  return {
    isValid,
    message: messages.length > 0 ? messages.join('. ') : 'Text structure is valid',
    ending,
    hasKhmer,
  };
}

module.exports = {
  KhmerPunctuation,
  addSentenceEnding,
  addParagraphEnding,
  addClosingPunctuation,
  normalizeToPunctuation,
  standardizeEnding,
  detectEnding,
  ensureKhmerPunctuation,
  cleanInconsistentPunctuation,
  convertWesternToKhmerEnding,
  batchProcess,
  validateKhmerStructure,
  createBatches,
};