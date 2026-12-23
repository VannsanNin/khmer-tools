/**
 * Multilingual messages for Khmer Tools Add-on.
 * Provides error and success messages in both Khmer and English.
 * All messages are pure functions that can be tested independently.
 */

/**
 * Message categories for different contexts.
 * @type {Object}
 */
const MessageCategories = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
};

/**
 * Default messages in English and Khmer.
 * Messages are organized by function and locale.
 */
const Messages = {
  // General messages
  GENERAL: {
    en: {
      success: 'Operation completed successfully',
      error: 'An error occurred',
      info: 'Information',
      warning: 'Warning',
      cancelled: 'Operation cancelled',
    },
    km: {
      success: 'កាន់ការប្រើប្រាស់ត្រឹមនេះត្រូន្រី',
      error: 'មានកំហួយការកែស្រួរក្នុងការប្រើប្រាស់',
      info: 'ព័នណ៍តានៃការប្រើប្រាស់',
      warning: 'ប្រភេទកាន់ការប្រើប្រាស់',
      cancelled: 'ការប្រើប្រាស់ត្រឹមនេះត្រូន្រី',
    },
  },

  // Menu-related messages
  MENU: {
    en: {
      show_sidebar: 'Show Khmer Tools Sidebar',
      about: 'About Khmer Tools',
      no_selection: 'Please select text first',
      document_error: 'Document error',
    },
    km: {
      show_sidebar: 'បានការប្រើប្រាស់Sidebar។',
      about: 'របាគ័ណខ្មែនទំនិញ។',
      no_selection: 'រើសអក្រិន្តជើងឡើយមក្នុងជន័យ',
      document_error: 'ការការដូច្នេះក្នុងការប្រើក្នុងកាន់កាន់ប្រភេទកាន់កាន់',
    },
  },

  // Khmer processing messages
  KHMER_PROCESSING: {
    en: {
      add_sentence_ending: 'Sentence ending added',
      add_paragraph_ending: 'Paragraph ending added',
      add_closing: 'Closing punctuation added',
      punctuation_normalized: 'Punctuation normalized',
      whitespace_cleaned: 'Whitespace cleaned',
      word_spacing_added: 'Word spacing added',
      word_spacing_removed: 'Word spacing removed',
      no_khmert_text: 'No Khmer text detected',
    },
    km: {
      add_sentence_ending: '។ការប្រើប្រាស់។',
      add_paragraph_ending: '៕ការប្រើប្រាស់។',
      add_closing: 'ៗការប្រើប្រាស់។',
      punctuation_normalized: 'ការការណ័នាកម្រោងកម្រោង។',
      whitespace_cleaned: 'ការការណ័នាសេវភៅក្នុងការកែស្តិទឹក។',
      word_spacing_added: 'ការការណ័នាសេវភៅកម្រោងការប្រេកការ។',
      word_spacing_removed: 'ការការណ័នាសេវភៅកម្រោងការប្រេកការ។',
      no_khmert_text: 'មិនអាចទាន់សម្រួឋខ្មែនទែនាំទ្របៀត។',
    },
  },

  // Formatting messages
  FORMATTING: {
    en: {
      text_set_to_bold: 'Text set to bold',
      text_set_to_italic: 'Text set to italic',
      bold_italic_toggled: 'Bold/Italic toggled',
      font_color_changed: 'Font color changed',
      background_color_changed: 'Background color changed',
      hyperlink_added: 'Hyperlink added',
      please_select_text: 'Please select text first',
    },
    km: {
      text_set_to_bold: 'អក្សិស្ធដឹកជានិច្រើន',
      text_set_to_italic: 'អក្សិស្ធដឹកជានិច្រើនដូច្នេះ',
      bold_italic_toggled: 'ការផ្លាស់ការបានកំហួយនិច្រើននិងនឹងតម្លៃ។',
      font_color_changed: 'កម្រោងកម្រៀងកម្រៀនកែស្រួរ',
      background_color_changed: 'កម្រោងការពណ៌នាកម្រៀន',
      hyperlink_added: 'កម្រោងការ៖កែស្រួរប្រាប់លំនាក់។',
      please_select_text: 'រើសអក្រិន្តជើងឡើយមក្នុន៍',
    },
  },

  // Table messages
  TABLES: {
    en: {
      table_inserted: 'Table inserted successfully',
      row_deleted: 'Row deleted',
      column_deleted: 'Column deleted',
      row_added: 'Row added',
      column_added: 'Column added',
      table_cleared: 'Table content cleared',
      invalid_dimensions: 'Invalid table dimensions',
    },
    km: {
      table_inserted: 'ការកំនួតជើងជាមួយការខែរូបមណ្ឌ្ដិលា។',
      row_deleted: 'បញ្ជាក់នេះការ។',
      column_deleted: 'បញ្ជាក់ជម្រើសនេះការ។',
      row_added: 'នឹងប្រើប្រាស់នេះ។',
      column_added: 'ប្រើប្រាស់ជម្រើសនេះ។',
      table_cleared: 'ការលុបសម្រួគទេការកំនួតជើងជាមួយ។',
      invalid_dimensions: 'ថ្មីលទ្ធផលសម្រួគទេការកំនួតជើងជាមួយ។',
    },
  },

  // Digit conversion messages
  DIGIT_CONVERSION: {
    en: {
      digits_converted: 'Digits converted',
      arabic_to_khmer: 'Arabic digits to Khmer',
      khmer_to_arabic: 'Khmer digits to Arabic',
      mixed_text: 'Mixed text (no conversion)',
    },
    km: {
      digits_converted: 'ការការណ័នាប្រៀបការអកច្ចេទទឹក។',
      arabic_to_khmer: 'ដើម្បីការប្រៀបអកច្ចេទArabic ទឹក។',
      khmer_to_arabic: 'ដើម្បីការប្រៀបអកច្ចេទខ្មែនទឹក។',
      mixed_text: 'រួចរាល់មន្ត្រីអត្តសញ្ញិ៍ទំនិញ។',
    },
  },

  // Validation messages
  VALIDATION: {
    en: {
      valid_structure: 'Text structure is valid',
      invalid_structure: 'Text structure is invalid',
      missing_punctuation: 'Missing Khmer punctuation',
      duplicate_punctuation: 'Duplicate punctuation found',
    },
    km: {
      valid_structure: 'ការការណ័នាកម្រោងត្រឹមនេះត្រូន្រី',
      invalid_structure: 'ការការណ័នាកម្រោងមិនត្រឹមនេះ។',
      missing_punctuation: 'មិនអាចប្រៀបការការណ័នាកម្រោង។',
      duplicate_punctuation: 'មិនអាចប្រៀបការការណ័នាកម្រោងក�ន្ន័ំ។',
    },
  },

  // Help/about messages
  HELP: {
    en: {
      about_title: 'About Khmer Tools',
      about_description:
        'A Google Docs Editor Add-on for Khmer language processing.',
      features: 'Features:',
      word_segmentation: '- Khmer word segmentation',
      punctuation_handling: '- Khmer punctuation handling (។, ៕, ៗ, ។ល។)',
      digit_conversion: '- Digit conversion (Arabic ↔ Khmer)',
      text_cleanup: '- Text cleanup and formatting',
      table_tools: '- Table tools',
      version: 'Version 1.0.0',
    },
    km: {
      about_title: 'របាគ័ណខ្មែនទំនិញ។',
      about_description:
        'ក៞នុរោងកម្រោងខ្មែនទំនីនិងការការណ័នាសេវភោនៃការប្រើប្រាស់។',
      features: 'ការការណ័នាសេវភោនៃ:',
      word_segmentation: '- ការការណ័នាសេវភោនខ្មែន។',
      punctuation_handling: '- ការការណ័នាកម្រោងកម្រោងខ្មែន។',
      digit_conversion: '- ការប្រៀបការអកច្ចេទទឹកខ្មែនទំនិញ។',
      text_cleanup: '- ការការណ័នាសេវភោននិងការប្រើក្នុងការប្រើប្រាស់។',
      table_tools: '- ការកំនួតជើងជាមួយ។',
      version: 'ទីតាំង 1.0.0',
    },
  },
};

/**
 * Get a message in the specified language.
 *
 * @param {string} category - Message category (e.g., 'general', 'menu', 'khmer_processing')
 * @param {string} key - Message key (e.g., 'success', 'error')
 * @param {string} [language='en'] - Language code ('en' or 'km')
 * @returns {string} The message text
 */
function getMessage(category, key, language = 'en') {
  const lang = language === 'km' ? 'km' : 'en';
  const categoryMessages = Messages[category];

  if (categoryMessages && categoryMessages[lang] && categoryMessages[lang][key]) {
    return categoryMessages[lang][key];
  }

  // Fallback to English
  if (categoryMessages && categoryMessages[en] && categoryMessages[en][key]) {
    return categoryMessages[en][key];
  }

  // Final fallback: return the key
  return key;
}

/**
 * Get a success message in the specified language.
 *
 * @param {string} key - Specific success message key (optional)
 * @param {string} [language='en'] - Language code
 * @returns {string} Success message
 */
function getSuccessMessage(key, language = 'en') {
  return getMessage('general', key || 'success', language);
}

/**
 * Get an error message in the specified language.
 *
 * @param {string} key - Specific error message key (optional)
 * @param {string} [language='en'] - Language code
 * @returns {string} Error message
 */
function getErrorMessage(key, language = 'en') {
  return getMessage('general', key || 'error', language);
}

/**
 * Get a validation message in the specified language.
 *
 * @param {string} key - Validation message key
 * @param {string} [language='en'] - Language code
 * @returns {string} Validation message
 */
function getValidationMessage(key, language = 'en') {
  return getMessage('validation', key, language);
}

/**
 * Format a message with variables.
 * Simple placeholder replacement: {0}, {1}, etc.
 *
 * @param {string} category - Message category
 * @param {string} key - Message key
 * @param {string} language - Language code
 * @param {...string} vars - Variables to replace
 * @returns {string} Formatted message with variables replaced
 */
function formatMessage(category, key, language, ...vars) {
  let message = getMessage(category, key, language);

  for (let i = 0; i < vars.length; i++) {
    message = message.replace(`{${i}}`, vars[i] || '');
  }

  return message;
}

/**
 * Get bilingual message string: "English (Khmer)" or just one language.
 * Useful for showing both languages side-by-side.
 *
 * @param {string} category - Message category
 * @param {string} key - Message key
 * @returns {string} Bilingual message string
 */
function getBilingualMessage(category, key) {
  const english = getMessage(category, key, 'en');
  const khmer = getMessage(category, key, 'km');

  return `EN: ${english} | KM: ${khmer}`;
}

/**
 * Show a message box with bilingual text.
 * Useful for add-on UI feedback.
 *
 * @param {string} category - Message category
 * @param {string} key - Message key
 * @param {string} [language='en'] - Primary language
 */
function showMessage(category, key, language = 'en') {
  const msg = getMessage(category, key, language);
  const ui = DocumentApp.getUi();
  ui.alert(`Khmer Tools: ${category.replace(/_/g, ' ')}`, msg, 'OK');
}

/**
 * Show a bilingual message box (English + Khmer).
 *
 * @param {string} category - Message category
 * @param {string} key - Message key
 */
function showBilingualMessage(category, key) {
  const bilingual = getBilingualMessage(category, key);
  const ui = DocumentApp.getUi();
  ui.alert(`Khmer Tools: ${category.replace(/_/g, ' ')}`, bilingual, 'OK');
}

module.exports = {
  MessageCategories,
  Messages,
  getMessage,
  getSuccessMessage,
  getErrorMessage,
  getValidationMessage,
  formatMessage,
  getBilingualMessage,
  showMessage,
  showBilingualMessage,
};