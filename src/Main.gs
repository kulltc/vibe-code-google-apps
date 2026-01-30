/**
 * Main entry point for the web application.
 * Handles GET requests and serves the appropriate view.
 *
 * @param {Object} e - Event object containing request parameters
 * @returns {HtmlOutput} The rendered HTML page
 */
function doGet(e) {
  const page = e.parameter.page || 'Index';

  // Route to the appropriate view
  const template = HtmlService.createTemplateFromFile('views/' + page);

  return template.evaluate()
    .setTitle('My App')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Include HTML files (partials/templates) in other HTML files.
 * Use with: <?!= include('includes/Common') ?>
 *
 * @param {string} filename - Path to the file to include (without .html)
 * @returns {string} The file content as a string
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
