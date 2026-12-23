/**
 * Unit tests for Khmer Tools punctuation processing functions.
 * Tests pure functions for Khmer punctuation handling.
 * Includes ។ល។ combined punctuation examples and idempotency testing.
 */

const {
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
} = require('../src/punctuation');

const KhmerTexts = {
  SENTENCE: 'ខ្មែនភាសា។',
  PARAGRAPH: 'ការណ័នាសេវភោនខ្មែន។',
  COMBINED: '។ល។',
  EMPTY: '',
  WITH_PUNCT: 'ខ្មែនភាសា។',
  WESTERN: 'This is a sentence.',
  MIXED: 'Hello world ។',
};

/**
 * Test Suite: Khmer Punctuation Basics
 */
describe('Khmer Punctuation Basics', () => {
  test('KhmerPunctuation object exists', () => {
    expect(KhmerPunctuation.SENTENCE_END).toBe('។');
    expect(KhmerPunctuation.PARAGRAPH_END).toBe('៕');
    expect(KhmerPunctuation.CLOSING).toBe('ៗ');
    expect(KhmerPunctuation.SENTENCE_END_PAIR).toBe('។ល។');
  });

  test('addSentenceEnding basic', () => {
    const result = addSentenceEnding('ខ្មែនភាសា');
    expect(result).toBe('ខ្មែនភាសា។');
  });

  test('addSentenceEnding already has ។', () => {
    const result = addSentenceEnding('ខ្មែនភាសា។');
    expect(result).toBe('ខ្មែនភាសា។');
  });

  test('addSentenceEnding with ៕', () => {
    const result = addSentenceEnding('ខ្មែន៕');
    // Should replace ៕ with ។
    expect(result).toBe('ខ្មែន។');
  });

  test('addSentenceEnding empty', () => {
    const result = addSentenceEnding('');
    expect(result).toBe('។');
  });

  test('addParagraphEnding basic', () => {
    const result = addParagraphEnding('ខ្មែនភាសា');
    expect(result).toBe('ខ្មែនភាសា៕');
  });

  test('addParagraphEnding already has ៕', () => {
    const result = addParagraphEnding('ខ្មែន៕');
    expect(result).toBe('ខ្មែន៕');
  });

  test('addClosingPunctuation basic', () => {
    const result = addClosingPunctuation('ខ្មែនភាសា');
    expect(result).toBe('ខ្មែនភាសាៗ');
  });

  test('addClosingPunctuation already has ៗ', () => {
    const result = addClosingPunctuation('ខ្មែនៗ');
    expect(result).toBe('ខ្មែនៗ');
  });
});

/**
 * Test Suite: Normalize to Punctuation
 */
describe('Normalize to Punctuation', () => {
  test('normalizeToPunctuation to ។', () => {
    const result = normalizeToPunctuation('ខ្មែន៕', '។');
    expect(result).toBe('ខ្មែន។');
  });

  test('normalizeToPunctuation to ៕', () => {
    const result = normalizeToPunctuation('ខ្មែន។', '៕');
    expect(result).toBe('ខ្មែន៕');
  });

  test('normalizeToPunctuation to ៗ', () => {
    const result = normalizeToPunctuation('ខ្មែន។', 'ៗ');
    expect(result).toBe('ខ្មែនៗ');
  });

  test('normalizeToPunctuation combined ។ល។ to ៕', () => {
    const result = normalizeToPunctuation('ខ្មែន។ល។', '៕');
    expect(result).toBe('ខ្មែន៕');
  });
});

/**
 * Test Suite: Standardize Ending
 */
describe('Standardize Ending', () => {
  test('standardizeEnding - ។', () => {
    const result = standardizeEnding('ខ្មែន។', '។');
    expect(result).toBe('ខ្មែន។');
  });

  test('standardizeEnding - convert ។ល។ to ។', () => {
    const result = standardizeEnding('ខ្មែន។ល។', '។');
    expect(result).toBe('ខ្មែន។');
  });

  test('standardizeEnding - convert ។ល។ to ៕', () => {
    const result = standardizeEnding('ខ្មែន។ល។', '៕');
    expect(result).toBe('ខ្មែន៕');
  });

  test('standardizeEnding - empty text', () => {
    const result = standardizeEnding('', '។');
    expect(result).toBe('។');
  });
});

/**
 * Test Suite: Detect Ending
 */
describe('Detect Ending', () => {
  test('detectEnding - ។', () => {
    const result = detectEnding('ខ្មែន។');
    expect(result).toBe('។');
  });

  test('detectEnding - ៕', () => {
    const result = detectEnding('ខ្មែន៕');
    expect(result).toBe('៕');
  });

  test('detectEnding - ៗ', () => {
    const result = detectEnding('ខ្មែនៗ');
    expect(result).toBe('ៗ');
  });

  test('detectEnding - ។ល។', () => {
    const result = detectEnding('ខ្មែន។ល។');
    expect(result).toBe('។ល។');
  });

  test('detectEnding - no ending', () => {
    const result = detectEnding('ខ្មែនភាសា');
    expect(result).toBeNull();
  });
});

/**
 * Test Suite: Ensure Khmer Punctuation
 */
describe('Ensure Khmer Punctuation', () => {
  describe('ensureKhmerPunctuation - already has punctuation', () => {
    const result = ensureKhmerPunctuation('ខ្មែន។');
    expect(result).toBe('ខ្មែន។');
  });

  test('ensureKhmerPunctuation - no punctuation', () => {
    const result = ensureKhmerPunctuation('ខ្មែនភាសា');
    expect(result).toBe('ខ្មែនភាសា។');
  });

  test('ensureKhmerPunctuation - empty', () => {
    const result = ensureKhmerPunctuation('');
    expect(result).toBe('។');
  });

  test('ensureKhmerPunctuation - idempotent', () => {
    const input = 'ខ្មែន។';
    const result1 = ensureKhmerPunctuation(input);
    const result2 = ensureKhmerPunctuation(result1);
    expect(result1).toBe(result2);
  });
});

/**
 * Test Suite: Clean Inconsistent Punctuation
 */
describe('Clean Inconsistent Punctuation', () => {
  test('cleanInconsistentPunctuation basic', () => {
    const result = cleanInconsistentPunctuation('ខ្មែន។។។');
    expect(result).toBeDefined();
  });

  test('cleanInconsistentPunctuation no punctuation adds ។', () => {
    const result = cleanInconsistentPunctuation('ខ្មែនភាសា');
    expect(result).toBe('ខ្មែនភាសា។');
  });

  test('cleanInconsistentPunctuation preserves ។ល។', () => {
    const result = cleanInconsistentPunctuation('ខ្មែន។ល។');
    expect(result).toBe('ខ្មែន។ល។');
  });
});

/**
 * Test Suite: Western to Khmer Ending
 */
describe('Western to Khmer Ending', () => {
  test('convertWesternToKhmerEnding no Khmer ending', () => {
    const result = convertWesternToKhmerEnding('Hello world.');
    expect(result).toBe('Hello world។');
  });

  test('convertWesternToKhmerEnding already has Khmer', () => {
    const result = convertWesternToKhmerEnding('Hello world។');
    expect(result).toBe('Hello world។');
  });

  test('convertWesternToKhmerEnding with !', () => {
    const result = convertWesternToKhmerEnding('Hello world!');
    expect(result).toBe('Hello world។');
  });
});

/**
 * Test Suite: Batch Process
 */
describe('Batch Process', () => {
  test('batchProcess basic', () => {
    const items = ['ខ្មែន។', 'សម្រាប់។'];
    const handler = (text) => text;
    const result = batchProcess(items, handler, 2);
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
  });

  test('batchProcess empty array', () => {
    const result = batchProcess([], (t) => t, 5);
    expect(result).toEqual([]);
  });
});

/**
 * Test Suite: Validate Khmer Structure
 */
describe('Validate Khmer Structure', () => {
  test('validateKhmerStructure - valid with punctuation', () => {
    const result = validateKhmerStructure('ខ្មែន។');
    expect(result.isValid).toBe(true);
    expect(result.ending).toBe('។');
  });

  test('validateKhmerStructure - valid empty', () => {
    const result = validateKhmerStructure('');
    expect(result.isValid).toBe(true);
  });

  test('validateKhmerStructure - missing punctuation', () => {
    const result = validateKhmerStructure('ខ្មែនភាសា');
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('punctuation');
  });

  test('validateKhmerStructure - duplicate punctuation', () => {
    const result = validateKhmerStructure('។។។');
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('Duplicate');
  });
});
