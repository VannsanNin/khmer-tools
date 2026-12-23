/**
 * Table manipulation functions for Khmer Tools Add-on.
 * Works with Google Docs DocumentApp API.
 * Preserves existing table formatting and data.
 */

/**
 * Create a new table in the document with specified dimensions.
 * The table is inserted at the current cursor position.
 *
 * @param {number} rows - Number of rows
 * @param {number} columns - Number of columns
 * @returns {GoogleAppsScript.Document.Table} Created table, or null on failure
 */
function createTable(rows, columns) {
  if (rows <= 0 || columns <= 0) return null;

  try {
    // Insert table at current cursor position
    const body = DocumentApp.getActiveDocument().getBody();
    const table = body.insertTable(rows, columns, DocumentApp.getCursor().getOffset());

    // Set default column widths to be equal
    const tableWidth = columns;
    for (let i = 0; i < rows; i++) {
      const row = table.getRow(i);
      for (let j = 0; j < columns; j++) {
        const cell = row.getCell(j);
        // Set cell minimum width - Google Docs handles this automatically
        // but we can set padding
        cell.setMinimumHeight(10);
      }
    }

    return table;
  } catch (e) {
    // Logger.log('Error creating table: ' + e);
    return null;
  }
}

/**
 * Merge cells in a table horizontally.
 * Merges specified cells in a row.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to merge cells in
 * @param {number} rowIndex - Row index (0-based)
 * @param {number} startCol - Starting column index (0-based)
 * @param {number} endCol - Ending column index (inclusive, 0-based)
 * @returns {boolean} True if merge was successful
 */
function mergeCellsHorizontally(table, rowIndex, startCol, endCol) {
  if (!table) return false;
  if (rowIndex < 0 || rowIndex >= table.getNumRows()) return false;
  if (startCol < 0 || endCol >= table.getNumColumns()) return false;
  if (startCol > endCol) return false;

  try {
    const row = table.getRow(rowIndex);
    const startCell = row.getCell(startCol);
    const endCell = row.getCell(endCol);

    // Merge cells from startCol to endCol
    startCell.merge(startCell, endCell);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Merge cells in a table vertically.
 * Merges specified cells in a column across multiple rows.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to merge cells in
 * @param {number} startRow - Starting row index (0-based)
 * @param {number} endRow - Ending row index (inclusive, 0-based)
 * @param {number} colIndex - Column index (0-based)
 * @returns {boolean} True if merge was successful
 */
function mergeCellsVertically(table, startRow, endRow, colIndex) {
  if (!table) return false;
  if (startRow < 0 || endRow >= table.getNumRows()) return false;
  if (colIndex < 0 || colIndex >= table.getNumColumns()) return false;
  if (startRow > endRow) return false;

  try {
    const numRows = endRow - startRow + 1;
    // Get the top cell and merge downward
    const topCell = table.getRow(startRow).getCell(colIndex);
    const bottomCell = table.getRow(endRow).getCell(colIndex);

    // Merge the top cell with the bottom one (merges the range)
    topCell.merge(topCell, bottomCell);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Set the text content of a specific table cell.
 * Preserves existing cell formatting where possible.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to modify
 * @param {number} rowIndex - Row index (0-based)
 * @param {number} colIndex - Column index (0-based)
 * @param {string} text - New text content
 * @returns {boolean} True if content was set
 */
function setCellText(table, rowIndex, colIndex, text) {
  if (!table) return false;
  if (rowIndex < 0 || rowIndex >= table.getNumRows()) return false;
  if (colIndex < 0 || colIndex >= table.getNumColumns()) return false;

  try {
    const row = table.getRow(rowIndex);
    const cell = row.getCell(colIndex);
    cell.setText(text);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Get the text content of a specific table cell.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to read from
 * @param {number} rowIndex - Row index (0-based)
 * @param {number} colIndex - Column index (0-based)
 * @returns {string} Cell text content, or empty string
 */
function getCellText(table, rowIndex, colIndex) {
  if (!table) return '';
  if (rowIndex < 0 || rowIndex >= table.getNumRows()) return '';
  if (colIndex < 0 || colIndex >= table.getNumColumns()) return '';

  try {
    const row = table.getRow(rowIndex);
    const cell = row.getCell(colIndex);
    return cell.getText();
  } catch (e) {
    return '';
  }
}

/**
 * Get the number of rows in a table.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to measure
 * @returns {number} Number of rows, or 0 if invalid
 */
function getTableNumRows(table) {
  if (!table) return 0;
  return table.getNumRows();
}

/**
 * Get the number of columns in a table.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to measure
 * @returns {number} Number of columns, or 0 if invalid
 */
function getTableNumColumns(table) {
  if (!table) return 0;
  return table.getNumColumns();
}

/**
 * Delete a specific row from a table.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to modify
 * @param {number} rowIndex - Row index to delete (0-based)
 * @returns {boolean} True if row was deleted
 */
function deleteTableRow(table, rowIndex) {
  if (!table) return false;
  if (rowIndex < 0 || rowIndex >= table.getNumRows()) return false;

  try {
    table.getRow(rowIndex).remove();
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Delete a specific column from a table.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to modify
 * @param {number} colIndex - Column index to delete (0-based)
 * @returns {boolean} True if column was deleted
 */
function deleteTableColumn(table, colIndex) {
  if (!table) return false;
  if (colIndex < 0 || colIndex >= table.getNumColumns()) return false;

  try {
    // Remove the content from each cell in the column, effectively deleting it
    for (let i = 0; i < table.getNumRows(); i++) {
      const cell = table.getRow(i).getCell(colIndex);
      cell.removeFromParent();
    }
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Add a new row to the bottom of a table.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to modify
 * @param {number} [position] - Optional position to insert row at (0-based)
 * @returns {GoogleAppsScript.Document.TableRow} New row, or null on failure
 */
function addTableRow(table, position) {
  if (!table) return null;

  try {
    let row;
    if (position !== undefined && position >= 0 && position < table.getNumRows()) {
      // Insert at specific position
      row = table.insertTableRow(position);
    } else {
      // Add at the end
      row = table.insertTableRow(table.getNumRows());
    }
    return row;
  } catch (e) {
    return null;
  }
}

/**
 * Add a new column to the right of a table.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to modify
 * @param {number} [position] - Optional position to insert column at (0-based)
 * @returns {boolean} True if column was added
 */
function addTableColumn(table, position) {
  if (!table) return false;

  try {
    let colIdx;
    if (position !== undefined && position >= 0 && position <= table.getNumColumns()) {
      // Insert at specific position
      table.insertTableColumn(position);
    } else {
      // Add at the end
      table.insertTableColumn(table.getNumColumns());
    }
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Clear all content from a table, removing text from all cells.
 * Does not delete the table structure.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to clear
 * @returns {boolean} True if table was cleared
 */
function clearTableContent(table) {
  if (!table) return false;

  try {
    const rows = table.getNumRows();
    const cols = table.getNumColumns();

    for (let i = 0; i < rows; i++) {
      const row = table.getRow(i);
      for (let j = 0; j < cols; j++) {
        const cell = row.getCell(j);
        cell.setText('');
      }
    }
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Extract all cell text from a table into a 2D array.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to extract from
 * @returns {Array<Array<string>>} 2D array of cell texts
 */
function extractTableData(table) {
  if (!table) return [];

  const rows = table.getNumRows();
  const cols = table.getNumColumns();
  const data = [];

  for (let i = 0; i < rows; i++) {
    const rowData = [];
    for (let j = 0; j < cols; j++) {
      rowData.push(getCellText(table, i, j));
    }
    data.push(rowData);
  }

  return data;
}

/**
 * Populate a table with 2D array data.
 * Replaces existing content while trying to preserve formatting.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to populate
 * @param {Array<Array<string>>} data - 2D array of strings to populate
 * @returns {boolean} True if data was populated
 */
function populateTableData(table, data) {
  if (!table) return false;
  if (!Array.isArray(data)) return false;

  const rows = data.length;
  const cols = data[0] ? data[0].length : 0;

  if (rows === 0 || cols === 0) {
    // Clear the table
    return clearTableContent(table);
  }

  // If table has different dimensions, adjust
  if (table.getNumRows() !== rows || table.getNumColumns() !== cols) {
    // For simplicity, clear and recreate if dimensions differ significantly
    // Or we could delete extra rows/columns
    if (rows > table.getNumRows()) {
      // Add rows
      const needed = rows - table.getNumRows();
      for (let i = 0; i < needed; i++) {
        addTableRow(table, table.getNumRows());
      }
    }
    if (cols > table.getNumColumns()) {
      // Add columns
      const needed = cols - table.getNumColumns();
      for (let i = 0; i < needed; i++) {
        addTableColumn(table, table.getNumColumns());
      }
    }
    if (rows < table.getNumRows()) {
      // Remove extra rows
      const toRemove = table.getNumRows() - rows;
      for (let i = 0; i < toRemove; i++) {
        // Delete from the end
        deleteTableRow(table, table.getNumRows() - 1);
      }
    }
    if (cols < table.getNumColumns()) {
      // Remove extra columns
      const toRemove = table.getNumColumns() - cols;
      for (let i = 0; i < toRemove; i++) {
        deleteTableColumn(table, table.getNumColumns() - 1);
      }
    }
  }

  // Now populate the data
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      setCellText(table, i, j, data[i][j] || '');
    }
  }

  return true;
}

/**
 * Format a table with borders, colors, and other styling.
 * Preserves existing formatting where possible, adds defaults where needed.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to format
 * @param {Object} options - Formatting options
 * @param {string} [options.borderColor] - Border color (CSS color or Google Docs color name)
 * @param {string} [options.backgroundColor] - Header row background color
 * @param {boolean} [options.hasHeader=false] - Whether first row is a header
 * @returns {boolean} True if formatting was applied
 */
function formatTable(table, options = {}) {
  if (!table) return false;

  const {
    borderColor = '#000000',
    backgroundColor = '#D9E1F2',
    hasHeader = false,
  } = options;

  try {
    const rows = table.getNumRows();
    const cols = table.getNumColumns();

    // Set border width for all cells
    for (let i = 0; i < rows; i++) {
      const row = table.getRow(i);
      for (let j = 0; j < cols; j++) {
        const cell = row.getCell(j);
        // Google Docs API sets cell borders
        cell.setBorderColor(borderColor, true, true, true, true); // top, bottom, left, right
        cell.setBorderWidth(1); // 1pt border
      }
    }

    // Format header row if specified
    if (hasHeader && rows > 0) {
      const headerRow = table.getRow(0);
      for (let j = 0; j < cols; j++) {
        const cell = headerRow.getCell(j);
        cell.setBackgroundColor(backgroundColor);
        // Make header text bold
        const style = cell.getTextStyle();
        style.bold = true;
        cell.setTextStyle(style);
      }
    }

    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Search for text within a table and return cell locations.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to search in
 * @param {string} searchText - Text to search for
 * @param {boolean} [caseSensitive=false] - Whether search is case-sensitive
 * @returns {Array<Object>} Array of {row, col} objects where text was found
 */
function searchTableText(table, searchText, caseSensitive = false) {
  if (!table) return [];
  if (!searchText) return [];

  const results = [];
  const rows = table.getNumRows();
  const cols = table.getNumColumns();

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const cellText = getCellText(table, i, j);

      if (caseSensitive) {
        if (cellText.includes(searchText)) {
          results.push({ row: i, col: j });
        }
      } else {
        if (cellText.toLowerCase().includes(searchText.toLowerCase())) {
          results.push({ row: i, col: j });
        }
      }
    }
  }

  return results;
}

/**
 * Count the number of cells in a table that contain specific text.
 *
 * @param {GoogleAppsScript.Document.Table} table - Table to search in
 * @param {string} searchText - Text to count
 * @param {boolean} [caseSensitive=false] - Whether search is case-sensitive
 * @returns {number} Number of cells containing the text
 */
function countTableText(table, searchText, caseSensitive = false) {
  if (!table) return 0;
  const results = searchTableText(table, searchText, caseSensitive);
  return results.length;
}

module.exports = {
  createTable,
  mergeCellsHorizontally,
  mergeCellsVertically,
  setCellText,
  getCellText,
  getTableNumRows,
  getTableNumColumns,
  deleteTableRow,
  deleteTableColumn,
  addTableRow,
  addTableColumn,
  clearTableContent,
  extractTableData,
  populateTableData,
  formatTable,
  searchTableText,
  countTableText,
};