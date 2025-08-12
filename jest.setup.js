require('@testing-library/jest-dom');
require('whatwg-fetch'); // Polyfill fetch for Jest
// Polyfill TextEncoder for jsdom
if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = require('util').TextEncoder;
}