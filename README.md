# Khmer Tools – Google Docs Editor Add-on

## Overview

**Khmer Tools** is a Google Docs Editor Add-on for processing Khmer language text. It provides tools for:

- Khmer word segmentation and processing
- Punctuation handling (។, ៕, ៗ, ។ល។)
- Digit conversion (Arabic ↔ Khmer)
- Text cleanup and formatting
- Table manipulation
- Selection tools

Built with **Google Apps Script (V8)** and **clasp** for local development.

---

## Project Structure

```
khmer-tools/
├── .clasp.json          # clasp configuration
├── .claspignore         # clasp ignore patterns
├── appsscript.json      # Google Apps Script manifest
├── README.md            # This file
│
├── src/
│   ├── Code.js          # Main entry point (aggregates all modules)
│   ├── menu.js          # Menu creation (onInstall, onOpen)
│   ├── justify-spacing.js # Text justification and alignment
│   ├── cleanup.js       # Whitespace and text cleaning
│   ├── punctuation.js   # Khmer punctuation processing
│   ├── formatting.js    # Text formatting preservation
│   ├── tables.js        # Table creation and manipulation
│   ├── selection-tools.js # Cursor and selection utilities
│   ├── text-utils.js    # Pure functions for Khmer text processing
│   ├── messages.js      # Multilingual error/success messages
│   │
│   └── sidebar/
│       ├── Sidebar.html # Sidebar user interface
│       └── Sidebar.css.html # (optional separate CSS)
│
└── tests/
    ├── text-utils.test.js   # Node.js unit tests
    ├── punctuation.test.js  # Node.js unit tests
    ├── formatting.test.js   # Node.js unit tests
    └── package.json         # Node.js test dependencies
```

---

## Getting Started with clasp

### 1. Prerequisites

- **Node.js** installed (v18+ recommended for Intl.Segmenter support)
- **Google Cloud CLI** or Google Apps Script account
- **clasp** installed globally: `npm install -g clasp`

### 2. Login to clasp

```bash
clasp login
```

This will open a browser window for Google authentication.

### 3. Create the Project

Create a new Google Apps Script project:

```bash
cd /home/developer/Documents/Add-on
clasp create "Khmer Tools" --type Standalone
```

This creates `.clasp.json` and `appsscript.json`.

### 4. Push Code to Google Apps Script

After creating all source files, push the project:

```bash
clasp push
```

### 5. Deploy as Editor Add-on

Deploy the script as a Google Docs Editor Add-on:

```bash
clasp open
```

Then in the Apps Script editor:
1. Click the **Triggers** icon (clock icon)
2. Click **Add Trigger**
3. Select `onOpen` → From spreadsheet → On open → Save
4. Similarly add `onInstall` trigger (from installation)

### 6. Test the Add-on

Open Google Docs, create a new document, and you should see **"Khmer Tools"** in the menu.

---

## Development Workflow

### Running Locally

```bash
# Start clasp watch mode (auto-push on save)
clasp watch
```

### Testing

Run the Node.js unit tests:

```bash
cd /home/developer/Documents/Add-on/tests
npm install       # Install dependencies (Jest)
npm test          # Run all tests
```

### File Structure

- **src/*.js** - Main source modules (pure functions + Apps Script wrappers)
- **src/sidebar/** - HTML/CSS for the sidebar interface
- **tests/** - Node.js test files for pure functions
- **appsscript.json** - Manifest with minimum required scopes

---

## Available Scripts

In the `tests/` directory:

| Command | Description |
|---------|-------------|
| `npm test` | Run all unit tests |
| `npm test -- --testNamePattern=pattern` | Run tests matching a pattern |
| `npm test -- -u` | Update snapshots |

---

## Test Coverage

The test suite includes pure function tests for:

### text-utils.test.js
- Arabic digits to Khmer conversion
- Khmer digits to Arabic conversion
- Khmer word segmentation with `Intl.Segmenter('km')`
- Punctuation normalization
- Whitespace cleaning
- Digit conversion idempotency
- Empty string handling
- Mixed script detection

### punctuation.test.js
- Adding sentence ending (។)
- Adding paragraph ending (៕)
- Adding closing punctuation (ៗ)
- Normalizing to specific punctuation
- Ensuring Khmer punctuation
- Cleaning inconsistent punctuation
- Western to Khmer ending conversion
- Batch processing
- Structure validation

### formatting.test.js
- Style extraction and comparison
- Text style creation
- Formatting merge operations
- Cloning formatting objects

**Khmer test examples included:**
- `។ល។` combined punctuation handling
- Running the same tool twice (idempotency)
- Khmer digit conversion
- English digit conversion
- Empty strings and whitespace

---

## Minimum OAuth Scopes

The `appsscript.json` includes only the minimum scopes required:

```json
{
  "oauthScopes": [
    "https://www.googleapis.com/auth/documents.currentonly",
    "https://www.googleapis.com/auth/documents"
  ]
}
```

- `documents.currentonly` - Required for editing the current document (add-on usage)
- `documents` - Required for full document access (if needed for some operations)

Do not add additional scopes unless absolutely necessary.

---

## Beginner clasp Commands

### Login
```bash
clasp login
```

### Create Project
```bash
clasp create "Khmer Tools" --type Standalone
```

### Push Code
```bash
clasp push
```

### Open in Browser
```bash
clasp open
```

### Watch Mode (auto-push)
```bash
clasp watch
```

### Remove Deployment
```bash
clasp remove
```

---

## Manual Testing Checklist

### Inside Google Docs

- [ ] **Opening Khmer Tools**: Document has Khmer Tools menu visible
- [ ] **Menu Creation**: `Khmer Tools` menu appears in the toolbar
- [ ] **onOpen(e)**: Menu appears automatically when document is opened
- [ ] **onInstall(e)**: Menu appears after add-on is installed
- [ ] **Sidebar Display**: Sidebar opens side-by-side with document
- [ ] **Language Toggle**: Switch between English and ភាសាខ្មែន
- [ ] **Word Processing**:
  - [ ] Justify Full text
  - [ ] Left Align text
  - [ ] Center Align text
  - [ ] Right Align text
- [ ] **Khmer Processing**:
  - [ ] Add sentence ending (។)
  - [ ] Add paragraph ending (៕)
  - [ ] Add closing punctuation (ៗ)
  - [ ] Normalize punctuation
  - [ ] Clean whitespace
  - [ ] Add/remove word spacing
- [ ] **Formatting**:
  - [ ] Make selected text bold
  - [ ] Make selected text italic
  - [ ] Change font color
  - [ ] Change background color
  - [ ] Add hyperlink to selected text
- [ ] **Tables**:
  - [ ] Insert table (specify rows/columns)
  - [ ] Delete row from table
  - [ ] Delete column from table
  - [ ] Add row to table
  - [ ] Add column to table
- [ ] **Tools**:
  - [ ] Convert digits (Arabic ↔ Khmer)
  - [ ] Process Khmer text (punctuation + whitespace)
- [ ] **Error Messages**: Clear messages in both English and Khmer
- [ ] **Success Messages**: Visible feedback after operations
- [ ] **Idempotency**: Running the same tool twice doesn't create duplicates
- [ ] **Formatting Preservation**: Bold, italic, colors, links preserved after edits
- [ ] **Long Documents**: Test with multi-page documents (batch processing)

---

## Known Limitations (Manual Testing Required)

The following features require manual testing inside Google Docs and cannot be fully tested with Node.js:

1. **Google Docs API Behavior**: Actual document editing, formatting preservation, and API responses can only be tested in a real Docs document.

2. **Sidebar Interaction**: The HTML Sidebar UI only renders inside Google Docs; local Node.js testing doesn't apply.

3. **clasp Deployment**: Actual `clasp login`, `clasp create`, and `clasp push` require Google authentication and cannot be automated in this environment.

4. **Execution Time Limits**: Google Apps Script's 6-minute execution limit can only be tested with real documents containing large amounts of text.

5. **Formatting Preservation**: While pure functions are tested, the actual Google Docs API's handling of character-level formatting (bold, color, links) during text edits must be verified manually.

6. **Khmer Unicode Rendering**: Complex Khmer Unicode sequences (។ល។, stacked characters) may render differently depending on the Google Docs display engine.

7. **Browser Intl.Segmenter**: The `Intl.Segmenter('km')` API behavior in the VS Code/node environment vs. the browser may differ slightly and should be verified.

8. **OAuth Scope Consent**: The minimum scopes configured in `appsscript.json` must be verified against Google's permission consent screen during publishing.

---

## Additional Notes

- **Idempotency**: All pure text-processing functions are designed to be idempotent. Running the same operation twice should produce the same result or be safely ignorable.

- **Batch Processing**: For long documents, the code includes `createBatches()` utility to break operations into manageable chunks to avoid Apps Script's 6-minute execution time limit.

- **Unicode Support**: All functions handle Unicode correctly, including Khmer characters in the U+1780-U+17FF range and punctuation marks ។ (U+17D4), ៕ (U+17D5), ៗ (U+17D6).

- **Backward Compatibility**: The add-on can be run multiple times without adverse effects. Operations that are intended to be one-time (like adding punctuation) check for existing punctuation before adding.

- **Error Handling**: All functions include try/catch blocks and return meaningful error messages in both English and Khmer via the `messages.js` module.