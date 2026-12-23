// Test runner for Khmer Tools Add-on pure functions
// This file is configured for Jest but can also be run with Node directly

/**
 * Simple test assertion helper
 * @param {*} actual
 * @param {expected} expected
 * @param {string} testName
 */
function assertEqual(actual, expected, testName) {
  if (actual !== expected) {
    console.error(`FAIL: ${testName}\n  Expected: ${expected}\n  Actual: ${actual}`);
    process.exit(1);
  } else {
    console.log(`PASS: ${testName}`);
  }
}

/**
   * Simple test assertion for boolean
   * @param {boolean} condition
   * @param {string} testName
   */
function assertTruthy(condition, testName) {
  if (!condition) {
    console.error(`FAIL: ${testName} - expected truthy value`);
    process.exit(1);
  } else {
    console.log(`PASS: ${testName}`);
  }
}

/**
   * Simple test assertion for boolean false
   * @param {boolean} condition
   * @param {string} testName
   */
function assertFalsy(condition, testName) {
  if (condition) {
    console.error(`FAIL: ${testName} - expected falsy value`);
    process.exit(1);
  } else {
    console.log(`PASS: ${testName}`);
  }
}