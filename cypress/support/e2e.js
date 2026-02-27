// ***********************************************************
// e2e.js - loaded before every spec file
// ***********************************************************

import './commands';

// Hide fetch/XHR requests from command log (reduces noise)
const app = window.top;
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

// Global error handling
Cypress.on('uncaught:exception', (err) => {
  // Return false to prevent Cypress from failing the test
  // on known third-party script errors
  if (err.message.includes('ResizeObserver loop')) {
    return false;
  }
});
