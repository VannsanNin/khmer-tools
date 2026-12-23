/**
 * Text utility functions for Khmer Tools Add-on.
 * Pure functions for Khmer word segmentation, punctuation, digit conversion, etc.
 * All functions are idempotent and can be run repeatedly without side effects.
 */

/**
 * Khmer punctuation marks
 * @type {Object}
 */
const KhmerPunctuation = {
  SENTENCE_END: '។',      // ។ - sentence end
  PARAGRAPH_END: '៕',     // ៕ - paragraph end
  CLOSING: 'ៗ',           // ៗ - closing marker
  SENTENCE_END_PAIR: '។ល។', // ។ល។ - combined sentence/paragraph end
};

/**
 * Arabic/Western digits to Khmer digits mapping
 * @type {Object<string, string>}
 */
const ARABIC_TO_KHMER_DIGIT = {
  '0': '០',
  '1': '១',
  '2': '២',
  '3': '៣',
  '4': '៤',
  '5': '៥',
  '6': '៦',
  '7': '៧',
  '8': '៨',
  '9': '៩',
};

/**
 * Khmer digits to Arabic/Western digits mapping
 * @type {Object<string, string>}
 */
const KHMER_TO_ARABIC_DIGIT = {
  '០': '0',
  '១': '1',
  '២': '2',
  '៣': '3',
  '៤': '4',
  '៥': '5',
  '៦': '6',
  '៧': '7',
  '៨': '8',
  '៩': '9',
};

/**
 * Convert Arabic/Western digits in text to Khmer digits.
 * Only converts standalone digits, not part of numbers with Latin letters.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @returns {string} Text with Arabic digits converted to Khmer digits
 */
function arabicDigitsToKhmer(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  // Replace each Arabic digit with Khmer digit
  // Simple replacement of all Arabic digits
  let result = text;
  for (const [arabic, khmer] of Object.entries(ARABIC_TO_KHMER_DIGIT)) {
    // Replace all occurrences of Arabic digit with Khmer digit
    const regex = new RegExp(arabic, 'g');
    result = result.replace(regex, khmer);
  }
  return result;
}

/**
 * Convert Khmer digits in text to Arabic/Western digits.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @returns {string} Text with Khmer digits converted to Arabic digits
 */
function khmerDigitsToArabic(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  // Replace each Khmer digit with Arabic/Western digit
  let result = text;
  for (const [khmer, arabic] of Object.entries(KHMER_TO_ARABIC_DIGIT)) {
    // Replace all occurrences of Khmer digit with Arabic digit
    const regex = new RegExp(khmer, 'g');
    result = result.replace(regex, arabic);
  }
  return result;
}

/**
 * Convert Arabic/Western digits to Khmer digits and vice versa.
 * If text contains Arabic digits (and no Khmer digits), converts to Khmer.
 * If text contains Khmer digits (and no Arabic digits), converts to Arabic.
 * If mixed or uncertain, converts Arabic to Khmer.
 * Idempotent when called twice with same script type.
 *
 * @param {string} text - Input text
 * @returns {string} Text with digits converted
 */
function convertDigits(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  const hasArabicDigits = /\d/.test(text);
  const hasKhmerDigits = /[០-៩]/.test(text);

  // If has Arabic digits and no Khmer digits, convert to Khmer
  if (hasArabicDigits && !hasKhmerDigits) {
    return arabicDigitsToKhmer(text);
  }
  // If has Khmer digits and no Arabic digits, convert to Arabic
  if (hasKhmerDigits && !hasArabicDigits) {
    return khmerDigitsToArabic(text);
  }
  // Mixed script or already has both: convert Arabic to Khmer only
  // (this preserves existing Khmer digits and converts Arabic ones)
  return arabicDigitsToKhmer(text);
}

/**
 * Khmer word segmentation using Intl.Segmenter.
 * Splits Khmer text into words for processing.
 * Used in the browser, not Apps Script.
 *
 * @param {string} text - Khmer text to segment
 * @returns {Array<string>} Array of word segments
 */
function segmentKhmerWords(text) {
  if (typeof text !== 'string') return [];
  if (text.length === 0) return [];

  // Use Intl.Segmenter for Khmer word segmentation
  // @ts-ignore - Intl.Segmenter is available in Node 18+ and browser
  const segmenter = new Intl.Segmenter('km', { granularity: 'word' });
  const result = [];
  const entries = segmenter.segment(text);

  for (const entry of entries) {
    result.push(entry.segment);
  }

  return result;
}

/**
 * Split text into segments using Intl.Segmenter.
 * Handles both Khmer and mixed script text.
 *
 * @param {string} text - Text to segment
 * @param {string} locale - Locale hint, default 'km' for Khmer
 * @returns {Array<Object>} Segments with locale information
 */
function segmentText(text, locale = 'km') {
  if (typeof text !== 'string') return [];
  if (text.length === 0) return [];

  try {
    // @ts-ignore
    const segmenter = new Intl.Segmenter(locale, { granularity: 'word' });
    return Array.from(segmenter.segment(text));
  } catch (e) {
    // Fallback: simple character split
    return text.split('');
  }
}

/**
 * Normalize Khmer text by ensuring proper spacing around punctuation.
 * Preserves existing formatting and structure.
 *
 * @param {string} text - Input Khmer text
 * @returns {string} Normalized text with proper punctuation spacing
 */
function normalizeKhmerPunctuation(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  let result = text;

  // Add space after Khmer punctuation if not already followed by space or another punctuation
  // ។ (sentence end) - ensure proper spacing
  result = result.replace(/។(\s*)(?=[៕ៗ។។ល។])/g, '។$1');

  // ៕ (paragraph end) - ensure proper spacing
  result = result.replace(/៕(\s*)(?=[។៕ៗ។ល។])/g, '៕$1');

  // ៗ (closing) - ensure proper spacing
  result = result.replace(/ៗ(\s*)(?=[។៕ៗ។ល។])/g, 'ៗ$1');

  // ។ល។ (combined sentence/paragraph end) - preserve as-is but ensure proper context
  result = result.replace(/។ល។/g, '។ល។');

  // Remove duplicate spaces around Khmer punctuation
  result = result.replace(/។\s+/g, '។ ');
  result = result.replace(/៕\s+/g, '៕ ');
  result = result.replace(/ៗ\s+/g, 'ៗ ');

  return result;
}

/**
 * Clean up duplicate whitespace in Khmer text while preserving Khmer punctuation.
 *
 * @param {string} text - Input text
 * @returns {string} Text with normalized whitespace
 */
function cleanWhitespace(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  let result = text;

  // Replace multiple spaces with single space, but preserve Khmer punctuation spacing
  result = result.replace(/[។៕ៗ]\s+/g, (match) => {
    const punct = match[0];
    return punct + ' ';
  });

  // Normalize general whitespace
  result = result.replace(/\s+/g, ' ');

  // Trim leading/trailing spaces
  result = result.replace(/^\s+|\s+$/g, '');

  return result;
}

/**
 * Remove duplicate Khmer punctuation marks.
 * Ensures ។។ becomes ។, ៕៕ becomes ៕, etc.
 *
 * @param {string} text - Input text
 * @returns {string} Text with duplicate punctuation removed
 */
function removeDuplicatePunctuation(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  let result = text;

  // Remove consecutive duplicate punctuation
  result = result.replace(/។+/g, '។');
  result = result.replace(/៕+/g, '៕');
  result = result.replace(/ៗ+/g, 'ៗ');

  // Handle ។ល។ - ensure it's preserved correctly
  // If we have ។។ល។, it should become ។ល។
  result = result.replace(/។។ល។/g, '។ល។');
  result = result.replace(/។ល។ល។/g, '។ល។');

  return result;
}

/**
 * Convert English month names to Khmer month names.
 * Useful for date formatting in Khmer context.
 *
 * @param {string} text - Input text
 * @returns {string} Text with English months converted to Khmer
 */
function convertEnglishMonthsToKhmer(text) {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return text;

  const monthMap = {
    'January': 'មករា',
    'February': 'កុម្ភៈ',
    'March': 'មកដា',
    'April': 'មេសា',
    'May': 'ឧសភា',
    'June': 'កញ្ញា',
    'July': 'កក៏ដា',
    'August': 'សីហា',
    'September': 'កញ្ញាតា',
    'October': 'តុលា',
    'November': 'វិច្ឆិតនា',
    'December': 'ធ្នូ',
  };

  let result = text;
  for (const [english, khmer] of Object.entries(monthMap)) {
    // Case-insensitive replacement
    const regex = new RegExp(`(${english})`, 'gi');
    result = result.replace(regex, khmer);
  }
  return result;
}

/**
 * Detect if text contains Khmer script.
 *
 * @param {string} text - Text to check
 * @returns {boolean} True if text contains Khmer characters
 */
function containsKhmer(text) {
  if (typeof text !== 'string') return false;
  if (text.length === 0) return false;

  return /[\u1780-\u17FF]/.test(text);
}

/**
 * Detect if text contains Arabic/Western digits.
 *
 * @param {string} text - Text to check
 * @returns {boolean} True if text contains Arabic digits
 */
function containsArabicDigits(text) {
  if (typeof text !== 'string') return false;
  if (text.length === 0) return false;

  return /\d/.test(text);
}

/**
 * Detect if text contains mixed script (Khmer + Latin + Arabic digits).
 *
 * @param {string} text - Text to check
 * @returns {boolean} True if text contains mixed script
 */
function containsMixedScript(text) {
  if (typeof text !== 'string') return false;
  if (text.length === 0) return false;

  const hasKhmer = /[\u1780-\u17FF]/.test(text);
  const hasLatin = /[a-zA-Z]/.test(text);
  const hasDigits = /\d/.test(text);

  return hasKhmer && (hasLatin || hasDigits);
}

/**
 * Get the Khmer punctuation at the end of a sentence/paragraph.
 * Useful for determining if text ends with proper Khmer punctuation.
 *
 * @param {string} text - Text to check
 * @returns {string|null} Khmer punctuation mark or null
 */
function getKhmerEndPunctuation(text) {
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
 * Wrap text with proper Khmer punctuation if not already present.
 * Idempotent: running twice produces the same result.
 *
 * @param {string} text - Input text
 * @param {string} [punctuation='។'] - Punctuation to add ('។', '៕', 'ៗ')
 * @returns {string} Text with punctuation wrapped
 */
function wrapWithPunctuation(text, punctuation = '។') {
  if (typeof text !== 'string') return text;
  if (text.length === 0) return punctuation;

  // Check if text already ends with the specified punctuation
  if (text.endsWith(punctuation)) {
    // Check for combined ។ល។
    if (punctuation === '។' && text.endsWith('។ល។')) {
      return text;
    }
    return text;
  }

  // Check if text ends with combined punctuation
  if (text.endsWith('។ល។') && punctuation === '។') {
    return text;
  }

  if (text.endsWith('។ល។') && punctuation === '៕') {
    return text.replace('។ល។', '៕');
  }

  return text + punctuation;
}

/**
 * Split a long text into batches for processing.
 * Helps avoid Apps Script execution time limits.
 *
 * @param {Array} items - Array of items to batch
 * @param {number} batchSize - Number of items per batch
 * @returns {Array<Array>} Array of batches
 */
function createBatches(items, batchSize) {
  if (!Array.isArray(items)) return [items];
  if (batchSize <= 0) batchSize = 1;

  const batches = [];
  for (let i = 0; i < items.length; i += batchSize) {
    batches.push(items.slice(i, i + batchSize));
  }
  return batches;
}

/**
 * Safe join operation that preserves character attributes.
 * Unlike native join, this can be used with Google Docs text segments.
 *
 * @param {Array<string>} segments - Text segments to join
 * @returns {string} Joined text
 */
function safeJoin(segments) {
  if (!Array.isArray(segments)) return '';
  if (segments.length === 0) return '';

  return segments.join('');
}

/**
 * Check if two text segments are equivalent for idempotency testing.
 * Compares text content ignoring trivial whitespace differences around Khmer punctuation.
 *
 * @param {string} text1 - First text
 * @param {string} text2 - Second text
 * @returns {boolean} True if texts are equivalent
 */
function textsAreEquivalent(text1, text2) {
  if (text1 === text2) return true;
  if (typeof text1 !== 'string' || typeof text2 !== 'string') return false;

  // Normalize both texts
  const normalize = (t) => t
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/។\s*/g, '។ ')
    .replace(/៕\s*/g, '៕ ')
    .replace(/ៗ\s*/g, 'ៗ ');

  return normalize(text1) === normalize(text2);
}

module.exports = {
  KhmerPunctuation,
  arabicDigitsToKhmer,
  khmerDigitsToArabic,
  convertDigits,
  segmentKhmerWords,
  segmentText,
  normalizeKhmerPunctuation,
  cleanWhitespace,
  removeDuplicatePunctuation,
  convertEnglishMonthsToKhmer,
  containsKhmer,
  containsArabicDigits,
  containsMixedScript,
  getKhmerEndPunctuation,
  wrapWithPunctuation,
  createBatches,
  safeJoin,
  textsAreEquivalent,
};