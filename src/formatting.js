/**
 * Text formatting functions for Khmer Tools Add-on.
 * Pure functions for preserving and applying text formatting.
 * All functions are idempotent and designed to work with Google Docs APIs.
 */

/**
 * Define formatting options that can be preserved or applied.
 * @type {Object}
 */
const FormattingOptions = {
  BOLD: 'bold',
  ITALIC: 'italic',
  BOLD_ITALIC: 'boldItalic',
  STRIKETHROUGH: 'strikethrough',
  UNDERLINE: 'underline',
  BACKGROUND_COLOR: 'backgroundColor',
  FOREGROUND_COLOR: 'foregroundColor',
  FONT_FAMILY: 'fontFamily',
  FONT_SIZE: 'fontSize',
  LINK: 'link',
};

/**
 * Extract formatting from a Google Docs Text style object.
 * This is a utility for understanding what attributes are available.
 *
 * @param {GoogleAppsScript.Document.TextStyle} style - Text style object from Docs API
 * @returns {Object} Extracted formatting properties
 */
function extractStyleProperties(style) {
  if (!style) return {};

  const properties = {};

  // Check for Google Docs method-based API
  const hasMethods = typeof style.isBold === 'function';

  if (hasMethods) {
    // Google Docs TextStyle object
    if (style.isBold() !== undefined && style.isBold() !== null) {
      properties.bold = style.isBold();
    }
    if (style.isItalic() !== undefined && style.isItalic() !== null) {
      properties.italic = style.isItalic();
    }
    if (style.isStrikethrough() !== undefined && style.isStrikethrough() !== null) {
      properties.strikethrough = style.isStrikethrough();
    }
    if (style.isUnderline() !== undefined && style.isUnderline() !== null) {
      properties.underline = style.isUnderline();
    }

    // Color properties
    if (style.getBackgroundColor()) {
      properties.backgroundColor = style.getBackgroundColor();
    }
    if (style.getColor()) {
      properties.foregroundColor = style.getColor();
    }
    if (style.getFontFamily()) {
      properties.fontFamily = style.getFontFamily();
    }
    if (style.getFontSize()) {
      properties.fontSize = style.getFontSize();
    }
    if (style.getLinkUrl()) {
      properties.linkUrl = style.getLinkUrl();
    }
  } else {
    // Plain JavaScript object with property-based API
    if (style.bold !== undefined && style.bold !== null) {
      properties.bold = style.bold;
    }
    if (style.italic !== undefined && style.italic !== null) {
      properties.italic = style.italic;
    }
    if (style.strikethrough !== undefined && style.strikethrough !== null) {
      properties.strikethrough = style.strikethrough;
    }
    if (style.underline !== undefined && style.underline !== null) {
      properties.underline = style.underline;
    }
    if (style.foregroundColor) {
      properties.foregroundColor = style.foregroundColor;
    }
    if (style.backgroundColor) {
      properties.backgroundColor = style.backgroundColor;
    }
    if (style.fontFamily) {
      properties.fontFamily = style.fontFamily;
    }
    if (style.fontSize) {
      properties.fontSize = style.fontSize;
    }
    if (style.linkUrl) {
      properties.linkUrl = style.linkUrl;
    }
  }

  return properties;
}

/**
 * Create a text style object with specified formatting.
 * Used when applying formatting to text in Google Docs.
 *
 * @param {Object} options - Formatting options
 * @param {boolean} [options.bold=false] - Whether text is bold
 * @param {boolean} [options.italic=false] - Whether text is italic
 * @param {boolean} [options.strikethrough=false] - Whether text has strikethrough
 * @param {boolean} [options.underline=false] - Whether text is underlined
 * @param {string} [options.backgroundColor] - Background color (RGB or name)
 * @param {string} [options.foregroundColor] - Foreground/text color (RGB or name)
 * @param {string} [options.fontFamily] - Font family name
 * @param {number} [options.fontSize] - Font size in points
 * @param {string} [options.link] - URL for hyperlink
 * @returns {Object} Text style object for Google Docs API
 */
function createTextStyle(options = {}) {
  const style = {};

  if (options.bold === true) style.bold = true;
  if (options.italic === true) style.italic = true;
  if (options.strikethrough === true) style.strikethrough = true;
  if (options.underline === true) style.underline = true;

  if (options.backgroundColor) style.backgroundColor = options.backgroundColor;
  if (options.foregroundColor) style.foregroundColor = options.foregroundColor;
  if (options.fontFamily) style.fontFamily = options.fontFamily;
  if (options.fontSize) style.fontSize = options.fontSize;

  if (options.link) style.linkUrl = options.link;

  // Set defaults for properties not specified
  if (style.bold === undefined) style.bold = false;
  if (style.italic === undefined) style.italic = false;

  return style;
}

/**
 * Compare two text style objects for equality.
 * Useful for checking if formatting needs to be applied or preserved.
 *
 * @param {Object} style1 - First style object
 * @param {Object} style2 - Second style object
 * @returns {boolean} True if styles are equivalent
 */
function stylesAreEqual(style1, style2) {
  if (!style1 && !style2) return true;
  if (!style1 || !style2) return false;

  const keys = new Set([
    ...Object.keys(style1),
    ...objectKeys(style2),
  ]);

  for (const key of keys) {
    const v1 = style1[key];
    const v2 = style2[key];

    // Handle boolean comparisons
    if (typeof v1 === 'boolean' && typeof v2 === 'boolean') {
      if (v1 !== v2) return false;
    }
    // Handle numeric comparisons (allow small differences in font size)
    else if (typeof v1 === 'number' && typeof v2 === 'number') {
      if (Math.abs(v1 - v2) > 0.1) return false; // 0.1pt tolerance
    }
    // Handle string comparisons
    else if (typeof v1 === 'string' && typeof v2 === 'string') {
      if (v1 !== v2) return false;
    }
    // Type mismatch
    else if (v1 !== v2) return false;
  }

  return true;
}

/**
 * Object.keys polyfill for older environments.
 * @param {Object} obj - Input object
 * @returns {Array<string>} Array of keys
 */
function objectKeys(obj) {
  if (obj !== Object(obj)) throw new TypeError('object expected');
  const keys = [];
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      keys.push(key);
    }
  }
  return keys;
}

/**
 * Safely merge formatting options, with later options taking precedence.
 * Used when preserving existing formatting while adding new attributes.
 *
 * @param {Object} base - Base formatting options
 * @param {Object} override - Overriding formatting options
 * @returns {Object} Merged formatting options
 */
function mergeFormatting(base, override) {
  if (!base) return override ? { ...override } : {};
  if (!override) return { ...base };

  return { ...base, ...override };
}

/**
 * Check if a Google Docs TextStyleRange contains meaningful formatting changes.
 * Used to determine if an edit would alter existing formatting.
 *
 * @param {GoogleAppsScript.Document.TextStyleRange} range - Text style range to check
 * @returns {boolean} True if range has formatting differences from default
 */
function hasFormattingChanges(range) {
  if (!range) return false;

  const style = range.getTextStyle();
  if (!style) return false;

  // Check if any non-default formatting is applied
  const defaultStyle = {
    bold: false,
    italic: false,
    foregroundColor: null,
    fontFamily: '',
    fontSize: 10, // default
    linkUrl: null,
    backgroundColor: null,
    underline: false,
    strikethrough: false,
  };

  const current = extractStyleProperties(style);
  return !stylesAreEqual(current, defaultStyle);
}

/**
 * Get the effective formatting of a text range, preserving existing attributes.
 * Returns a function that can be used to apply formatting without losing existing attributes.
 *
 * @param {GoogleAppsScript.Document.TextStyleRange} range - Text style range
 * @returns {Object} Preserved and additional formatting
 */
function preserveExistingFormatting(range) {
  if (!range) return {};

  const style = range.getTextStyle();
  if (!style) return {};

  // Extract all existing formatting
  const existing = extractStyleProperties(style);

  // Return with defaults for common attributes
  return {
    bold: existing.bold !== undefined ? existing.bold : false,
    italic: existing.italic !== undefined ? existing.italic : false,
    foregroundColor: existing.foregroundColor,
    backgroundColor: existing.backgroundColor,
    fontFamily: existing.fontFamily,
    fontSize: existing.fontSize,
    linkUrl: existing.linkUrl,
  };
}

/**
 * Format text for display in the Khmer Tools sidebar.
 * Converts formatting to a human-readable string.
 *
 * @param {Object} style - Text style object
 * @returns {string} Human-readable formatting description
 */
function formatStyleForDisplay(style) {
  if (!style) return 'No formatting';

  const parts = [];

  if (style.bold) parts.push('Bold');
  if (style.italic) parts.push('Italic');
  if (style.strikethrough) parts.push('Strikethrough');
  if (style.underline) parts.push('Underline');

  if (style.fontFamily) parts.push(`Font: ${style.fontFamily}`);
  if (style.fontSize) parts.push(`Size: ${style.fontSize}pt`);

  if (style.foregroundColor) parts.push(`Color: ${style.foregroundColor}`);
  if (style.backgroundColor) parts.push(`Bg: ${style.backgroundColor}`);

  if (style.linkUrl) parts.push(`Link: ${style.linkUrl}`);

  return parts.join(', ') || 'Default';
}

/**
 * Deep clone a formatting object.
 * Used to preserve formatting state before and after edits.
 *
 * @param {Object} obj - Object to clone
 * @returns {Object} Deep copy of the object
 */
function cloneFormatting(obj) {
  if (obj === null || obj === undefined) return obj;

  if (Array.isArray(obj)) return obj.map(cloneFormatting);

  if (typeof obj === 'object') {
    const cloned = {};
    for (const key of Object.keys(obj)) {
      cloned[key] = cloneFormatting(obj[key]);
    }
    return cloned;
  }

  return obj;
}

module.exports = {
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
};