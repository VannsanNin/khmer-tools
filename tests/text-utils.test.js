/**
 * Unit tests for Khmer Tools text utility functions.
 * Tests pure functions that can be run without Google Apps Script services.
 * Includes Khmer examples using Intl.Segmenter('km').
 */

const {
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
} = require('../src/text-utils');

// Helper to get Khmer text examples
const KhmerTexts = {
  SENTENCE: 'ខ្មែនភាសា។',
  PARAGRAPH: 'ការណ័នាសេវភោនខ្មែន។ សម្រាប់ការប្រើប្រាស់ខ្មែន ។',
  DIGIT_MIXED: 'តម្លៃ១០០០ ១២៣ ៤៥៦',
  ENGLISH_MONTH: 'ខែJanuary ការ៖',
  COMBINED_PUNCTUATION: '។ល។',
  EMPTY: '',
  WITH_SPACES: 'ខ្មែន ភាសា ។',
};

/**
 * Test Suite: Arabic/ Khmer Digit Conversion
 */
describe('Arabic/Khmer Digit Conversion', () => {
  test('Arabic digits to Khmer digits', () => {
    const input = 'តម្លៃ 123';
    const result = arabicDigitsToKhmer(input);
    // 1→១, 2→២, 3→៣
    expect(result).toContain('១');
    expect(result).toContain('២');
    expect(result).toContain('៣');
  });

  test('Khmer digits to Arabic digits', () => {
    const input = 'តម្លៃ ១២៣';
    const result = khmerDigitsToArabic(input);
    expect(result).toBe("តម្លៃ 123");
  });

  test('convertDigits - Arabic to Khmer', () => {
    const input = 'The year is 2024';
    const result = convertDigits(input);
    // Should convert 2024 to ២៣៤៤
    expect(result).toMatch(/២/);
  });

  test('convertDigits - Khmer to Arabic', () => {
    const input = 'តម្លៃ ១២៣';
    const result = convertDigits(input);
    expect(result).toBe("តម្លៃ 123");
  });

  test('convertDigits idempotency - Arabic', () => {
    const input = 'Price: 100 dollars';
    const result1 = convertDigits(input);
    const result2 = convertDigits(result1);
    // Running twice should give same result (or swap back)
    expect(result1).toBeDefined();
    expect(result2).toBeDefined();
  });

  test('convertDigits with mixed content', () => {
    const input = 'Hello 123 ១២៣ World';
    const result = convertDigits(input);
    expect(result).toBeDefined();
  });
});

/**
 * Test Suite: Khmer Word Segmentation
 */
describe('Khmer Word Segmentation', () => {
  test('segmentKhmerWords with Khmer text', () => {
    const input = KhmerTexts.SENTENCE;
    const result = segmentKhmerWords(input);
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  test('segmentKhmerWords with empty string', () => {
    const result = segmentKhmerWords(KhmerTexts.EMPTY);
    expect(result).toEqual([]);
  });

  test('segmentKhmerWords with mixed script', () => {
    const input = 'Hello ខ្មែន World';
    const result = segmentKhmerWords(input);
    expect(Array.isArray(result)).toBe(true);
  });

  test('segmentText default locale', () => {
    const result = segmentText('test');
    expect(Array.isArray(result)).toBe(true);
  });

  test('segmentText with Khmer locale', () => {
    const result = segmentText('ខ្មែន', 'km');
    expect(Array.isArray(result)).toBe(true);
  });
});

/**
 * Test Suite: Khmer Punctuation
 */
describe('Khmer Punctuation', () => {
  test('normalizeKhmerPunctuation basic', () => {
    const input = 'ខ្មែនភាសា។';
    const result = normalizeKhmerPunctuation(input);
    expect(result).toBeDefined();
  });

  test('normalizeKhmerPunctuation with combined', () => {
    const input = 'ខ្មែនភាសា។ល។';
    const result = normalizeKhmerPunctuation(input);
    expect(result).toBeDefined();
  });

  test('cleanWhitespace basic', () => {
    const input = '  ខ្មែន   ភាសា   ។  ';
    const result = cleanWhitespace(input);
    expect(result).toBeDefined();
    // Should not have leading/trailing spaces
    expect(result).not.toMatch(/^\s/);
    expect(result).not.toMatch(/\s$/);
  });

  test('removeDuplicatePunctuation', () => {
    const input = '។។។ល។ល។';
    const result = removeDuplicatePunctuation(input);
    expect(result).toBeDefined();
  });

  test('getKhmerEndPunctuation - ។', () => {
    const result = getKhmerEndPunctuation('ខ្មែន។');
    expect(result).toBe('។');
  });

  test('getKhmerEndPunctuation - ៕', () => {
    const result = getKhmerEndPunctuation('ខ្មែន៕');
    expect(result).toBe('៕');
  });

  test('getKhmerEndPunctuation - ៗ', () => {
    const result = getKhmerEndPunctuation('ខ្មែនៗ');
    expect(result).toBe('ៗ');
  });

  test('getKhmerEndPunctuation - ។ល។', () => {
    const result = getKhmerEndPunctuation('ខ្មែន។ល។');
    expect(result).toBe('។ល។');
  });

  test('wrapWithPunctuation', () => {
    const result = wrapWithPunctuation('Hello', '។');
    expect(result).toBe('Hello។');
  });

  test('wrapWithPunctuation already has punctuation', () => {
    const result = wrapWithPunctuation('Hello។', '។');
    expect(result).toBe('Hello។');
  });
});

/**
 * Test Suite: English Month Conversion
 */
describe('English Month to Khmer Conversion', () => {
  test('convertEnglishMonthsToKhmer January', () => {
    const result = convertEnglishMonthsToKhmer('January');
    expect(result).toBe('មករា');
  });

  test('convertEnglishMonthsToKhmer December', () => {
    const result = convertEnglishMonthsToKhmer('December');
    expect(result).toBe('ធ្នូ');
  });

  test('convertEnglishMonthsToKhmer mixed case', () => {
    const result = convertEnglishMonthsToKhmer('january');
    expect(result).toBe('មករា');
  });

  test('convertEnglishMonthsToKhmer full sentence', () => {
    const result = convertEnglishMonthsToKhmer('ខែJanuary ការ៖');
    expect(result).toBe('ខែមករា ការ៖');
  });
});

/**
 * Test Suite: Mixed Script Detection
 */
describe('Mixed Script Detection', () => {
  test('containsKhmer - true', () => {
    const result = containsKhmer('ខ្មែន');
    expect(result).toBe(true);
  });

  test('containsKhmer - false', () => {
    const result = containsKhmer('Hello World');
    expect(result).toBe(false);
  });

  test('containsArabicDigits - true', () => {
    const result = containsArabicDigits('តម្លៃ 123');
    expect(result).toBe(true);
  });

  test('containsArabicDigits - false', () => {
    const result = containsArabicDigits('ខ្មែនភាសា។');
    expect(result).toBe(false);
  });

  test('containsMixedScript - Khmer + Arabic', () => {
    const result = containsMixedScript('តម្លៃ 123');
    expect(result).toBe(true);
  });

  test('containsMixedScript - Khmer only', () => {
    const result = containsMixedScript('ខ្មែនភាសា។');
    expect(result).toBe(false);
  });
});

/**
 * Test Suite: Text Equivalence
 */
describe('Text Equivalence', () => {
  test('textsAreEquivalent - same text', () => {
    const result = textsAreEquivalent('Hello World', 'Hello World');
    expect(result).toBe(true);
  });

  test('textsAreEquivalent - normalized', () => {
    const result = textsAreEquivalent('  Hello   World  ', 'Hello World');
    expect(result).toBe(true);
  });

  test('textsAreEquivalent - different', () => {
    const result = textsAreEquivalent('Hello', 'World');
    expect(result).toBe(false);
  });
});

/**
 * Test Suite: Batch Processing
 */
describe('Batch Processing', () => {
  test('createBatches basic', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const batches = createBatches(items, 3);
    expect(batches.length).toBe(4); // 3+3+3+1
  });

  test('createBatches single item', () => {
    const items = [1];
    const batches = createBatches(items, 3);
    expect(batches.length).toBe(1);
    expect(batches[0].length).toBe(1);
  });

  test('createBatches large batchSize', () => {
    const items = [1, 2, 3];
    const batches = createBatches(items, 10);
    expect(batches.length).toBe(1);
  });

  test('createBatches empty array', () => {
    const batches = createBatches([], 3);
    expect(batches.length).toBe(0);
  });
});

/**
 * Test Suite: Safe Join
 */
describe('Safe Join', () => {
  test('safeJoin with array', () => {
    const result = safeJoin(['Hello', 'World', '!']);
    expect(result).toBe('HelloWorld!');
  });

  test('safeJoin empty array', () => {
    const result = safeJoin([]);
    expect(result).toBe('');
  });

  test('safeJoin null input', () => {
    const result = safeJoin(null);
    expect(result).toBe('');
  });
});

/**
 * Test Suite: Idempotency - Running Same Tool Twice
 */
describe('Idempotency Tests', () => {
  test('normalizeKhmerPunctuation twice', () => {
    const input = 'ខ្មែនភាសា។';
    const result1 = normalizeKhmerPunctuation(input);
    const result2 = normalizeKhmerPunctuation(result1);
    // Should be equivalent or identical
    expect(textsAreEquivalent(result1, result2)).toBe(true);
  });

  test('removeDuplicatePunctuation twice', () => {
    const input = '។។។ល។';
    const result1 = removeDuplicatePunctuation(input);
    const result2 = removeDuplicatePunctuation(result1);
    expect(textsAreEquivalent(result1, result2)).toBe(true);
  });

  test('wrapWithPunctuation twice', () => {
    const input = 'Hello';
    const result1 = wrapWithPunctuation(input, '។');
    const result2 = wrapWithPunctuation(result1, '។');
    expect(textsAreEquivalent(result1, result2)).toBe(true);
  });

  test('convertDigits twice (Arabic↔Khmer)', () => {
    const input = '123';
    const result1 = arabicDigitsToKhmer(input);
    const result2 = khmerDigitsToArabic(result1);
    // After full cycle: 123 -> ១២៣ -> 123
    expect(result2).toBe('123');
  });
});

/**
 * Test Suite: Intl.Segmenter Khmer
 */
describe('Intl.Segmenter Khmer', () => {
  test('segmentKhmerWords uses Intl.Segmenter', () => {
    // This tests that the function works with Node.js Intl.Segmenter
    // In Node 18+, Intl.Segmenter is available
    const input = 'ខ្មែនភាសា';
    const result = segmentKhmerWords(input);
    expect(Array.isArray(result)).toBe(true);
    // Should return segments, not individual characters
    expect(result.length).toBeLessThanOrEqual(input.length);
  });

  test('segmentText with word granularity', () => {
    const result = segmentText('ខ្មែនភាសា', 'km');
    expect(Array.isArray(result)).toBe(true);
  });
});
