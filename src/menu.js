/**
 * Menu management for Khmer Tools Google Docs Editor Add-on.
 * Handles onInstall(e) and onOpen(e) triggers as simple standalone functions.
 * Uses DocumentApp.getUi().createAddonMenu() for the add-on menu.
 *
 * Rule: onInstall(e) calls onOpen(e). Only one of each exists in the project.
 */

/**
 * Khmer Tools menu items configuration.
 * Pure data object - no functions inside.
 */
const KhmerToolsMenu = {
  CATEGORIES: {
    WORD_PROCESSING: 'Word Processing',
    KHMER_PROCESSING: 'Khmer Processing',
    FORMATTING: 'Formatting',
    TABLES: 'Tables',
    TOOLS: 'Tools',
    HELP: 'Help',
  },
  ITEMS: {
    JUSTIFY_FULL: 'Justify Full',
    LEFT_ALIGN: 'Left Align',
    CENTER_ALIGN: 'Center Align',
    RIGHT_ALIGN: 'Right Align',
    ADD_SENTENCE_END: 'Add Sentence Ending (។)',
    ADD_PARAGRAPH_END: 'Add Paragraph Ending (៕)',
    ADD_CLOSING: 'Add Closing (ៗ)',
    NORMALIZE_PUNCTUATION: 'Normalize Punctuation',
    CLEAN_WHITESPACE: 'Clean Whitespace',
    ADD_WORD_SPACING: 'Add Word Spacing',
    REMOVE_WORD_SPACING: 'Remove Word Spacing',
    MAKE_BOLD: 'Make Bold',
    MAKE_ITALIC: 'Make Italic',
    TOGGLE_BOLD_ITALIC: 'Bold Italic',
    CHANGE_FONT_COLOR: 'Change Font Color',
    CHANGE_BACKGROUND_COLOR: 'Change Background Color',
    ADD_HYPERLINK: 'Add Hyperlink',
    INSERT_TABLE: 'Insert Table',
    DELETE_ROW: 'Delete Row',
    DELETE_COLUMN: 'Delete Column',
    ADD_ROW: 'Add Row',
    ADD_COLUMN: 'Add Column',
    CONVERT_DIGITS: 'Convert Digits (Arabic ↔ Khmer)',
    PROCESS_KHMER_TEXT: 'Process Khmer Text',
    ABOUT: 'About Khmer Tools',
  },
};

/**
 * Create the Khmer Tools add-on menu when the document is opened.
 * Simple standalone trigger function - unique name "onOpen".
 * Google Docs calls this automatically on document open.
 *
 * @param {Object} e - Event object from Google Docs
 */
function onOpen(e) {
  try {
    buildKhmerToolsMenu();
  } catch (error) {
    // Silent error - menu may already exist from onInstall
    Logger.log('Khmer Tools: onOpen menu creation skipped - ' + error.message);
  }
}

/**
 * Create the Khmer Tools add-on menu when it's installed.
 * Simple standalone trigger function - unique name "onInstall".
 * Simply calls onOpen to build the same menu.
 * Google Docs calls this on add-on installation.
 *
 * @param {Object} e - Event object from Google Docs installation
 */
function onInstall(e) {
  onOpen(e);
}

/**
 * Build the Khmer Tools menu using createAddonMenu structure.
 * No setTitle(), no addSection() - uses addSubMenu(ui.createMenu(...)).
 * Builds menu from KhmerToolsMenu data object.
 */
function buildKhmerToolsMenu() {
  const ui = DocumentApp.getUi();

  // Create the main addon menu
  const mainMenu = ui.createAddonMenu();

  // Build the Khmer Tools submenu (single declaration)
  const khmerMenu = ui.createMenu('ការប្រើប្រាស់ខ្មែរ');

  // --- Word Processing submenu ---
  const wordMenu = ui.createMenu('Word Processing');
  wordMenu.addItem(KhmerToolsMenu.ITEMS.JUSTIFY_FULL, 'justifyFull');
  wordMenu.addItem(KhmerToolsMenu.ITEMS.LEFT_ALIGN, 'leftAlign');
  wordMenu.addItem(KhmerToolsMenu.ITEMS.CENTER_ALIGN, 'centerAlign');
  wordMenu.addItem(KhmerToolsMenu.ITEMS.RIGHT_ALIGN, 'rightAlign');
  khmerMenu.addSubMenu(wordMenu);

  // --- Khmer Processing submenu ---
  khmerMenu.addItem(KhmerToolsMenu.ITEMS.ADD_SENTENCE_END, 'addSentenceEnding');
  khmerMenu.addItem(KhmerToolsMenu.ITEMS.ADD_PARAGRAPH_END, 'addParagraphEnding');
  khmerMenu.addItem(KhmerToolsMenu.ITEMS.ADD_CLOSING, 'addClosingPunctuation');
  khmerMenu.addItem(KhmerToolsMenu.ITEMS.NORMALIZE_PUNCTUATION, 'normalizePunctuation');
  khmerMenu.addItem(KhmerToolsMenu.ITEMS.CLEAN_WHITESPACE, 'cleanWhitespace');
  khmerMenu.addItem(KhmerToolsMenu.ITEMS.ADD_WORD_SPACING, 'addWordSpacing');
  khmerMenu.addItem(KhmerToolsMenu.ITEMS.REMOVE_WORD_SPACING, 'removeWordSpacing');
  // Add sub-menus for spacing/punctuation
  khmerMenu.addSubMenu(ui.createMenu('Spacing Helpers').addItem('Add Word Space', 'addWordSpacing').addItem('Remove Word Space', 'removeWordSpacing'));
  khmerMenu.addSubMenu(ui.createMenu('Punctuation').addItem('Normalize Punctuation', 'normalizePunctuation').addItem('Clean Whitespace', 'cleanWhitespace'));
  khmerMenu.addSubMenu(ui.createMenu('Word Spacing').addItem('Add Word Space', 'addWordSpacing').addItem('Remove Word Space', 'removeWordSpacing'));

  // --- Formatting submenu ---
  const formattingMenu = ui.createMenu('Formatting');
  formattingMenu.addItem(KhmerToolsMenu.ITEMS.MAKE_BOLD, 'makeBold');
  formattingMenu.addItem(KhmerToolsMenu.ITEMS.MAKE_ITALIC, 'makeItalic');
  formattingMenu.addSubMenu(ui.createMenu('Bold/Ittalic').addItem('Bold Italic', 'toggleBoldItalic'));
  formattingMenu.addItem(KhmerToolsMenu.ITEMS.CHANGE_FONT_COLOR, 'changeFontColor');
  formattingMenu.addItem(KhmerToolsMenu.ITEMS.CHANGE_BACKGROUND_COLOR, 'changeBackgroundColor');
  formattingMenu.addItem(KhmerToolsMenu.ITEMS.ADD_HYPERLINK, 'addHyperlink');
  khmerMenu.addSubMenu(formattingMenu);

  // --- Tables submenu ---
  const tablesMenu = ui.createMenu('Tables');
  tablesMenu.addItem(KhmerToolsMenu.ITEMS.INSERT_TABLE, 'insertTableDialog');
  tablesMenu.addSubMenu(ui.createMenu('Row/Column').addItem('Delete Row', 'deleteRow').addItem('Delete Column', 'deleteColumn'));
  tablesMenu.addItem(KhmerToolsMenu.ITEMS.ADD_ROW, 'addRow');
  tablesMenu.addItem(KhmerToolsMenu.ITEMS.ADD_COLUMN, 'addColumn');
  khmerMenu.addSubMenu(tablesMenu);

  // --- Tools submenu ---
  const toolsMenu = ui.createMenu('Tools');
  toolsMenu.addItem(KhmerToolsMenu.ITEMS.CONVERT_DIGITS, 'convertDigitsDialog');
  toolsMenu.addItem(KhmerToolsMenu.ITEMS.PROCESS_KHMER_TEXT, 'processKhmerTextDialog');
  khmerMenu.addSubMenu(toolsMenu);

  // --- Help submenu ---
  const helpMenu = ui.createMenu('Help');
  helpMenu.addItem(KhmerToolsMenu.ITEMS.ABOUT, 'showAbout');
  khmerMenu.addSubMenu(helpMenu);

  // Attach the Khmer menu to the main addon menu
  mainMenu.addSubMenu(khmerMenu);

  // Finalize - add to UI
  mainMenu.addToUi();
}

/**
 * Show the Khmer Tools sidebar.
 * Simple function - no document.documentElement, setWidth, setHeight.
 * Uses the title "Khmer Tools".
 */
function showSidebar() {
  try {
    const html = HtmlService.createHtmlOutputFromFile('Sidebar')
      .setTitle('Khmer Tools');

    DocumentApp.getUi().showSidebar(html);
  } catch (e) {
    const ui = DocumentApp.getUi();
    ui.alert('Error showing sidebar: ' + e.message);
  }
}

/**
 * Show about dialog.
 */
function showAbout() {
  const ui = DocumentApp.getUi();
  ui.alert(
    'About Khmer Tools',
    'A Google Docs Editor Add-on for Khmer language processing.\n\nVersion 1.0.0\n\nFeatures:\n- Khmer word segmentation\n- Punctuation handling (។, ៕, ៗ, ។ល។)\n- Digit conversion (Arabic ↔ Khmer)\n- Text cleanup and formatting\n- Table tools\n- Selection tools',
    'OK'
  );
}

/* ==========================================
   MENU CALLBACK FUNCTIONS
   ========================================== */

/**
 * Apply full justification to selected text.
 */
function justifyFull() {
  const range = getCurrentSelection();
  if (range) {
    justifySpacing.justifyText(range);
  }
}

/**
 * Apply left alignment to selected text.
 */
function leftAlign() {
  const range = getCurrentSelection();
  if (range) {
    justifySpacing.leftAlignText(range);
  }
}

/**
 * Apply center alignment to selected text.
 */
function centerAlign() {
  const range = getCurrentSelection();
  if (range) {
    justifySpacing.centerText(range);
  }
}

/**
 * Apply right alignment to selected text.
 */
function rightAlign() {
  const range = getCurrentSelection();
  if (range) {
    justifySpacing.rightAlignText(range);
  }
}

/**
 * Add Khmer sentence ending (។) to selected text or current paragraph.
 */
function addSentenceEnding() {
  const range = getCurrentSelection();
  if (range) {
    const text = range.getText().trim();
    const normalized = punctuation.addSentenceEnding(text);
    // Use editAsText to set text while preserving surrounding formatting
    const doc = DocumentApp.getActiveDocument();
    const body = doc.getBody();
    // Get the offset of the range and set text
    const startOffset = range.getStartOffset();
    if (startOffset >= 0 && startOffset < body.getText().length) {
      body.editAsText().delete(startOffset, range.getText().length);
      body.editAsText().insert(startOffset, normalized);
    }
  } else {
    // No selection - try current paragraph
    const par = getCurrentParagraph();
    if (par) {
      let text = par.getText().trim();
      text = punctuation.addSentenceEnding(text);
      par.setText(text);
    } else {
      DocumentApp.getUi().alert('Please select text or place cursor in a paragraph');
    }
  }
}

/**
 * Add Khmer paragraph ending (៕) to selected text or current paragraph.
 */
function addParagraphEnding() {
  const range = getCurrentSelection();
  if (range) {
    const text = range.getText().trim();
    const normalized = punctuation.addParagraphEnding(text);
    const doc = DocumentApp.getActiveDocument();
    const body = doc.getBody();
    const startOffset = range.getStartOffset();
    if (startOffset >= 0 && startOffset < body.getText().length) {
      body.editAsText().delete(startOffset, range.getText().length);
      body.editAsText().insert(startOffset, normalized);
    } else {
      // No selection - try current paragraph
      const par = getCurrentParagraph();
      if (par) {
        let text = par.getText().trim();
        text = punctuation.addParagraphEnding(text);
        par.setText(text);
      } else {
        DocumentApp.getUi().alert('Please select text or place cursor in a paragraph');
      }
    }
  }
}

/**
 * Add Khmer closing punctuation (ៗ) to selected text or current paragraph.
 */
function addClosingPunctuation() {
  const range = getCurrentSelection();
  if (range) {
    const text = range.getText().trim();
    const normalized = punctuation.addClosingPunctuation(text);
    const doc = DocumentApp.getActiveDocument();
    const body = doc.getBody();
    const startOffset = range.getStartOffset();
    if (startOffset >= 0 && startOffset < body.getText().length) {
      body.editAsText().delete(startOffset, range.getText().length);
      body.editAsText().insert(startOffset, normalized);
    } else {
      // No selection - try current paragraph
      const par = getCurrentParagraph();
      if (par) {
        let text = par.getText().trim();
        text = punctuation.addClosingPunctuation(text);
        par.setText(text);
      } else {
        DocumentApp.getUi().alert('Please select text or place cursor in a paragraph');
      }
    }
  }
}

/**
 * Normalize Khmer punctuation in selected text.
 */
function normalizePunctuation() {
  const range = getCurrentSelection();
  if (range) {
    const text = range.getText().trim();
    const normalized = punctuation.normalizeKhmerPunctuation(text);
    const doc = DocumentApp.getActiveDocument();
    const body = doc.getBody();
    const startOffset = range.getStartOffset();
    if (startOffset >= 0 && startOffset < body.getText().length) {
      body.editAsText().delete(startOffset, range.getText().length);
      body.editAsText().insert(startOffset, normalized);
    } else {
      DocumentApp.getUi().alert('Please select text first');
    }
  }
}

/**
 * Clean whitespace in selected Khmer text.
 */
function cleanWhitespace() {
  const range = getCurrentSelection();
  if (range) {
    const text = range.getText().trim();
    const cleaned = punctuation.cleanWhitespace(text);
    const doc = DocumentApp.getActiveDocument();
    const body = doc.getBody();
    const startOffset = range.getStartOffset();
    if (startOffset >= 0 && startOffset < body.getText().length) {
      body.editAsText().delete(startOffset, range.getText().length);
      body.editAsText().insert(startOffset, cleaned);
    } else {
      DocumentApp.getUi().alert('Please select text first');
    }
  }
}

/**
 * Add word spacing between Khmer words.
 */
function addWordSpacing() {
  const range = getCurrentSelection();
  if (range) {
    const text = range.getText().trim();
    const spaced = punctuation.addWordSpacing(text);
    const doc = DocumentApp.getActiveDocument();
    const body = doc.getBody();
    const startOffset = range.getStartOffset();
    if (startOffset >= 0 && startOffset < body.getText().length) {
      body.editAsText().delete(startOffset, range.getText().length);
      body.editAsText().insert(startOffset, spaced);
    } else {
      DocumentApp.getUi().alert('Please select text first');
    }
  }
}

/**
 * Remove word spacing from Khmer text.
 */
function removeWordSpacing() {
  const range = getCurrentSelection();
  if (range) {
    const text = range.getText().trim();
    const unspaced = punctuation.removeWordSpacing(text);
    const doc = DocumentApp.getActiveDocument();
    const body = doc.getBody();
    const startOffset = range.getStartOffset();
    if (startOffset >= 0 && startOffset < body.getText().length) {
      body.editAsText().delete(startOffset, range.getText().length);
      body.editAsText().insert(startOffset, unspaced);
    } else {
      DocumentApp.getUi().alert('Please select text first');
    }
  }
}

/**
 * Make selected text bold - preserves existing formatting.
 */
function makeBold() {
  const range = getCurrentSelection();
  if (range) {
    // Use formatting.preserveExistingFormatting to keep other attrs
    const style = formatting.preserveExistingFormatting(range);
    style.bold = true;
    range.setTextStyle(style);
  } else {
    DocumentApp.getUi().alert('Please select text first');
  }
}

/**
 * Make selected text italic - preserves existing formatting.
 */
function makeItalic() {
  const range = getCurrentSelection();
  if (range) {
    const style = formatting.preserveExistingFormatting(range);
    style.italic = true;
    range.setTextStyle(style);
  } else {
    DocumentApp.getUi().alert('Please select text first');
  }
}

/**
 * Toggle bold and italic on selected text.
 */
function toggleBoldItalic() {
  const range = getCurrentSelection();
  if (range) {
    const style = formatting.preserveExistingFormatting(range);
    style.bold = !style.bold;
    style.italic = !style.italic;
    range.setTextStyle(style);
  } else {
    DocumentApp.getUi().alert('Please select text first');
  }
}

/**
 * Change font color of selected text - preserves existing formatting.
 */
function changeFontColor() {
  const range = getCurrentSelection();
  if (range) {
    const ui = DocumentApp.getUi();
    const response = ui.prompt('Enter font color (RGB or name):');
    const color = response.getResponseText().trim();
    if (color) {
      const style = formatting.preserveExistingFormatting(range);
      style.foregroundColor = color;
      range.setTextStyle(style);
    }
  } else {
    DocumentApp.getUi().alert('Please select text first');
  }
}

/**
 * Change background color of selected text - preserves existing formatting.
 */
function changeBackgroundColor() {
  const range = getCurrentSelection();
  if (range) {
    const ui = DocumentApp.getUi();
    const response = ui.prompt('Enter background color (RGB or name):');
    const color = response.getResponseText().trim();
    if (color) {
      const style = formatting.preserveExistingFormatting(range);
      style.backgroundColor = color;
      range.setTextStyle(style);
    }
  } else {
    DocumentApp.getUi().alert('Please select text first');
  }
}

/**
 * Add hyperlink to selected text - preserves existing formatting.
 */
function addHyperlink() {
  const range = getCurrentSelection();
  if (range) {
    const ui = DocumentApp.getUi();
    const response = ui.prompt('Enter hyperlink URL:');
    const url = response.getResponseText().trim();
    if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
      const style = formatting.preserveExistingFormatting(range);
      style.linkUrl = url;
      range.setTextStyle(style);
    } else if (url) {
      DocumentApp.getUi().alert('Please enter a valid URL starting with http:// or https://');
    }
  } else {
    DocumentApp.getUi().alert('Please select text first');
  }
}

/**
 * Show dialog to insert a table.
 */
function insertTableDialog() {
  const ui = DocumentApp.getUi();
  const response = ui.prompt('Enter table dimensions (rows,columns):');
  const dims = response.getResponseText().trim().split(',');

  if (dims.length === 2) {
    const rows = parseInt(dims[0], 10);
    const columns = parseInt(dims[1], 10);

    if (!isNaN(rows) && !isNaN(columns) && rows > 0 && columns > 0) {
      // Find table at cursor position or create new
      const range = getCurrentSelection();
      let table;

      if (range && range.getTable) {
        table = range.getTable();
      }

      if (table) {
        // Adjust existing table size
        const currentRows = table.getNumRows();
        const currentCols = table.getNumColumns();

        if (rows > currentRows) {
          const rowsToAdd = rows - currentRows;
          for (let i = 0; i < rowsToAdd; i++) {
            tables.addTableRow(table, currentRows + i);
          }
        } else if (rows < currentRows) {
          // Remove excess rows from bottom
          for (let i = 0; i < currentRows - rows; i++) {
            tables.deleteTableRow(table, currentRows - 1 - i);
          }
        }

        if (columns > currentCols) {
          const colsToAdd = columns - currentCols;
          for (let i = 0; i < colsToAdd; i++) {
            tables.addTableColumn(table, currentCols + i);
          }
        } else if (columns < currentCols) {
          // Remove excess columns from right
          for (let i = 0; i < currentCols - columns; i++) {
            tables.deleteTableColumn(table, currentCols - 1 - i);
          }
        }
      } else {
        // Create new table at cursor position
        table = tables.createTable(rows, columns);
      }

      if (table) {
        DocumentApp.getUi().alert('Table inserted successfully (' + rows + 'x' + columns + ')');
      } else {
        DocumentApp.getUi().alert('Failed to insert table');
      }
    } else {
      DocumentApp.getUi().alert('Please enter valid positive numbers for rows and columns');
    }
  } else {
    DocumentApp.getUi().alert('Please enter exactly two numbers separated by comma (e.g., 3,4)');
  }
}

/**
 * Delete the current row from a table at cursor or selection.
 * Walks up from cursor to find the containing row, not always index 0.
 */
function deleteRow() {
  const range = getCurrentSelection();
  if (range) {
    const table = range.getTable();
    if (table) {
      // Get the row index containing the cursor by walking up
      const offset = range.getStartOffset();
      let rowIndex = -1;

      // Walk through document tables to find which row contains the offset
      const body = DocumentApp.getActiveDocument().getBody();
      const tablesInDoc = body.getTables();

      if (tablesInDoc && tablesInDoc.length > 0) {
        const firstTable = tablesInDoc[0];
        // Walk through rows to find which one contains the offset
        let charCount = 0;
        for (let i = 0; i < firstTable.getNumRows(); i++) {
          const row = firstTable.getRow(i);
          const rowText = row.getText();
          const rowLength = rowText.length;
          if (offset >= charCount && offset < charCount + rowLength) {
            rowIndex = i;
            break;
          }
          charCount += rowLength + 1; // +1 for table cell separator
        }
      }

      // Fallback: if we couldn't determine the row, delete the first row
      if (rowIndex < 0) {
        tables.deleteTableRow(table, 0);
      } else {
        tables.deleteTableRow(table, rowIndex);
      }
    } else {
      DocumentApp.getUi().alert('No table found in selection');
    }
  } else {
    DocumentApp.getUi().alert('Please select text inside a table');
  }
}

/**
 * Delete the current column from a table at cursor or selection.
 * Walks up from cursor to find the containing column, not always index 0.
 */
function deleteColumn() {
  const range = getCurrentSelection();
  if (range) {
    const table = range.getTable();
    if (table) {
      // Similar logic to determine column index from offset
      const offset = range.getStartOffset();
      let colIndex = -1;

      const body = DocumentApp.getActiveDocument().getBody();
      const tablesInDoc = body.getTables();

      if (tablesInDoc && tablesInDoc.length > 0) {
        const firstTable = tablesInDoc[0];
        // Approximate column finding based on offset
        // Each column has approximate width; find which column the offset falls in
        let charCount = 0;
        for (let i = 0; i < firstTable.getNumColumns(); i++) {
          // Use getColumnWidth or approximate
          const colApproxWidth = 100; // default approximate
          const colStart = charCount;
          charCount += colApproxWidth + 5; // gap between columns
          if (offset >= colStart && offset < charCount) {
            colIndex = i;
            break;
          }
        }
      }

      // Fallback: delete first column
      if (colIndex < 0) {
        tables.deleteTableColumn(table, 0);
      } else {
        tables.deleteTableColumn(table, colIndex);
      }
    } else {
      DocumentApp.getUi().alert('No table found in selection');
    }
  } else {
    DocumentApp.getUi().alert('Please select text inside a table');
  }
}

/**
 * Add a row to the current table at cursor or selection.
 * Adds at the end of the table rather than always at index 0.
 */
function addRow() {
  const range = getCurrentSelection();
  if (range) {
    const table = range.getTable();
    if (table) {
      // Add row at the end of the table
      const currentRows = table.getNumRows();
      tables.addTableRow(table, currentRows);
    } else {
      DocumentApp.getUi().alert('No table found in selection');
    }
  } else {
    DocumentApp.getUi().alert('Please select text inside a table');
  }
}

/**
 * Add a column to the current table at cursor or selection.
 * Adds at the end of the table rather than always at index 0.
 */
function addColumn() {
  const range = getCurrentSelection();
  if (range) {
    const table = range.getTable();
    if (table) {
      // Add column at the end
      const currentCols = table.getNumColumns();
      tables.addTableColumn(table, currentCols);
    } else {
      DocumentApp.getUi().alert('No table found in selection');
    }
  } else {
    DocumentApp.getUi().alert('Please select text inside a table');
  }
}

/**
 * Show dialog to convert digits between Arabic and Khmer.
 */
function convertDigitsDialog() {
  const ui = DocumentApp.getUi();
  const response = ui.prompt('Enter text to convert digits:');
  const text = response.getResponseText().trim();

  if (text) {
    const converted = textUtils.convertDigits(text);
    ui.alert('Conversion Result:', 'Original: "' + text + '"\\nConverted: "' + converted + '"', 'OK');
  }
}

/**
 * Show dialog to process Khmer text.
 */
function processKhmerTextDialog() {
  const ui = DocumentApp.getUi();
  const response = ui.prompt('Enter Khmer text to process:');
  const text = response.getResponseText().trim();

  if (text) {
    let processed = punctuation.ensureKhmerPunctuation(text);
    processed = punctuation.normalizeKhmerPunctuation(processed);
    processed = textUtils.cleanWhitespace(processed);

    ui.alert('Processing Result:', 'Original: "' + text + '"\\nProcessed: "' + processed + '"', 'OK');
  }
}if (typeof module !== "undefined" && module.exports) { module.exports = { onOpen, onInstall, showSidebar, buildKhmerToolsMenu, KhmerToolsMenu }; }
