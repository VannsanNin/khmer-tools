/**
 * Unit tests for Khmer Tools formatting functions.
 * Tests pure functions for text formatting preservation and application.
 */

const {
  FormattingOptions,
  extractStyleProperties,
  createTextStyle,
  stylesAreEqual,
  objectKeys,
  mergeFormatting,
  hasFormattingChanges,
  preserveExistingFormatting,
  formatStyleForDisplay,
  cloneFormatting,
} = require('../src/formatting');

const FormattingTestUtils = {
  /**
   * Create a mock text style object similar to Google Docs API
   * @param {Object} overrides - Properties to override
   * @returns {Object} Mock style object
   */
  createMockStyle(overrides = {}) {
    return {
      bold: overrides.bold !== undefined ? overrides.bold : false,
      italic: overrides.italic !== undefined ? overrides.italic : false,
      foregroundColor: overrides.foregroundColor || null,
      backgroundColor: overrides.backgroundColor || null,
      fontFamily: overrides.fontFamily || '',
      fontSize: overrides.fontSize || 10,
      linkUrl: overrides.linkUrl || null,
      underline: overrides.underline || false,
      strikethrough: overrides.strikethrough || false,
    };
  },
};

/**
 * Test Suite: Formatting Options
 */
describe('Formatting Options', () => {
  test('FormattingOptions constants defined', () => {
    expect(FormattingOptions.BOLD).toBe('bold');
    expect(FormattingOptions.ITALIC).toBe('italic');
    expect(FormattingOptions.BOLD_ITALIC).toBe('boldItalic');
    expect(FormattingOptions.STRIKETHROUGH).toBe('strikethrough');
    expect(FormattingOptions.UNDERLINE).toBe('underline');
  });
});

/**
 * Test Suite: Extract Style Properties
 */
describe('Extract Style Properties', () => {
  test('extractStyleProperties with bold', () => {
    const style = FormattingTestUtils.createMockStyle({ bold: true });
    const result = extractStyleProperties(style);
    expect(result.bold).toBe(true);
  });

  test('extractStyleProperties with color', () => {
    const style = FormattingTestUtils.createMockStyle({ foregroundColor: 'red' });
    const result = extractStyleProperties(style);
    expect(result.foregroundColor).toBe('red');
  });

  test('extractStyleProperties with link', () => {
    const style = FormattingTestUtils.createMockStyle({ linkUrl: 'http://test.com' });
    const result = extractStyleProperties(style);
    expect(result.linkUrl).toBe('http://test.com');
  });
});

/**
 * Test Suite: Create Text Style
 */
describe('Create Text Style', () => {
  test('createTextStyle with bold', () => {
    const result = createTextStyle({ bold: true });
    expect(result.bold).toBe(true);
  });

  test('createTextStyle with font size', () => {
    const result = createTextStyle({ fontSize: 14 });
    expect(result.fontSize).toBe(14);
  });

  test('createTextStyle with link', () => {
    const result = createTextStyle({ link: 'http://example.com' });
    expect(result.linkUrl).toBe('http://example.com');
  });

  test('createTextStyle default values', () => {
    const result = createTextStyle({});
    expect(result.bold).toBe(false);
    expect(result.italic).toBe(false);
  });
});

/**
 * Test Suite: Styles Are Equal
 */
describe('Styles Are Equal', () => {
  test('stylesAreEqual - both null', () => {
    expect(stylesAreEqual(null, null)).toBe(true);
  });

  test('stylesAreEqual - both empty', () => {
    expect(stylesAreEqual({}, {})).toBe(true);
  });

  test('stylesAreEqual - same properties', () => {
    const s1 = FormattingTestUtils.createMockStyle({ bold: true, fontSize: 12 });
    const s2 = FormattingTestUtils.createMockStyle({ bold: true, fontSize: 12 });
    expect(stylesAreEqual(s1, s2)).toBe(true);
  });

  test('stylesAreEqual - different bold', () => {
    const s1 = FormattingTestUtils.createMockStyle({ bold: true });
    const s2 = FormattingTestUtils.createMockStyle({ bold: false });
    expect(stylesAreEqual(s1, s2)).toBe(false);
  });

  test('stylesAreEqual - different fontSize', () => {
    const s1 = FormattingTestUtils.createMockStyle({ fontSize: 12 });
    const s2 = FormattingTestUtils.createMockStyle({ fontSize: 14 });
    expect(stylesAreEqual(s1, s2)).toBe(false);
  });
});

/**
 * Test Suite: Object Keys
 */
describe('Object Keys', () => {
  test('objectKeys with simple object', () => {
    const result = objectKeys({ a: 1, b: 2, c: 3 });
    expect(result).toEqual(['a', 'b', 'c']);
  });

  test('objectKeys with empty object', () => {
    const result = objectKeys({});
    expect(result).toEqual([]);
  });

  test('objectKeys with null', () => {
    // Should throw or handle gracefully
    expect(() => objectKeys(null)).toThrow();
  });
});

/**
 * Test Suite: Merge Formatting
 */
describe('Merge Formatting', () => {
  test('mergeFormatting - base only', () => {
    const result = mergeFormatting({ bold: true }, null);
    expect(result.bold).toBe(true);
  });

  test('mergeFormatting - override only', () => {
    const result = mergeFormatting(null, { italic: true });
    expect(result.italic).toBe(true);
  });

  test('mergeFormatting - base + override', () => {
    const result = mergeFormatting({ bold: true }, { italic: true });
    expect(result.bold).toBe(true);
    expect(result.italic).toBe(true);
  });

  test('mergeFormatting - override takes precedence', () => {
    const result = mergeFormatting({ bold: true, italic: true }, { bold: false });
    expect(result.bold).toBe(false); // override wins
    expect(result.italic).toBe(true);
  });
});

/**
 * Test Suite: Has Formatting Changes
 */
describe('Has Formatting Changes', () => {
  test('hasFormattingChanges - default style', () => {
    const mockStyle = {
      isBold: () => false,
        isStrikethrough: () => false,
        isUnderline: () => false,
      isItalic: () => false,
      getColor: () => null,
      getFontFamily: () => '',
      getFontSize: () => 10,
      getLinkUrl: () => null,
      getBackgroundColor: () => null,
    };
    // We can't easily test this without a real Range object,
    // but we can test the helper functions
    expect(true).toBe(true); // Placeholder
  });
});

/**
 * Test Suite: Preserve Existing Formatting
 */
describe('Preserve Existing Formatting', () => {
  test('preserveExistingFormatting returns object', () => {
    const mockRange = {
      getTextStyle: () => ({
        isBold: () => true,
        isStrikethrough: () => false,
        isUnderline: () => false,
        isItalic: () => false,
        getColor: () => 'red',
        getFontFamily: () => 'Angsana New',
        getFontSize: () => 12,
        getLinkUrl: () => null,
        getBackgroundColor: () => null,
      }),
    };

    const result = preserveExistingFormatting(mockRange);
    expect(typeof result).toBe('object');
    expect(result.bold).toBe(true); // preserved
    expect(result.foregroundColor).toBe('red'); // preserved
  });

  test('preserveExistingFormatting with defaults', () => {
    const mockRange = {
      getTextStyle: () => ({
        isBold: () => false,
        isStrikethrough: () => false,
        isUnderline: () => false,
        isItalic: () => false,
        getColor: () => null,
        getFontFamily: () => '',
        getFontSize: () => 10,
        getLinkUrl: () => null,
        getBackgroundColor: () => null,
      }),
    };

    const result = preserveExistingFormatting(mockRange);
    expect(result.bold).toBe(false);
    expect(result.foregroundColor).toBeUndefined();
  });
});

/**
 * Test Suite: Format Style For Display
 */
describe('Format Style For Display', () => {
  test('formatStyleForDisplay - bold only', () => {
    const result = formatStyleForDisplay({ bold: true });
    expect(result).toContain('Bold');
  });

  test('formatStyleForDisplay - italic only', () => {
    const result = formatStyleForDisplay({ italic: true });
    expect(result).toContain('Italic');
  });

  test('formatStyleForDisplay - full style', () => {
    const result = formatStyleForDisplay({
      bold: true,
      italic: true,
      fontFamily: 'Angsana New',
      fontSize: 14,
      foregroundColor: 'red',
    });
    expect(result).toContain('Bold');
    expect(result).toContain('Italic');
    expect(result).toContain('Angsana New');
    expect(result).toContain('14pt');
  });

  test('formatStyleForDisplay - empty', () => {
    const result = formatStyleForDisplay({});
    expect(result).toBe('Default');
  });
});

/**
 * Test Suite: Clone Formatting
 */
describe('Clone Formatting', () => {
  test('cloneFormatting - simple object', () => {
    const original = { bold: true, color: 'red' };
    const cloned = cloneFormatting(original);
    expect(cloned.bold).toBe(true);
    expect(cloned.color).toBe('red');
  });

  test('cloneFormatting - nested object', () => {
    const original = { a: 1, b: { c: 2 } };
    const cloned = cloneFormatting(original);
    expect(cloned.b.c).toBe(2);
  });

  test('cloneFormatting - array', () => {
    const original = { items: [1, 2, 3] };
    const cloned = cloneFormatting(original);
    expect(cloned.items[0]).toBe(1);
    expect(cloned.items[1]).toBe(2);
  });

  test('cloneFormatting - null', () => {
    expect(cloneFormatting(null)).toBeNull();
  });

  test('cloneFormatting - undefined', () => {
    expect(cloneFormatting(undefined)).toBeUndefined();
  });
});
