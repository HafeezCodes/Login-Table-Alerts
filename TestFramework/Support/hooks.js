// TestFramework/Support/hooks.js
const { Before, After } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

function sanitizeFileName(name) {
  return name.replace(/[^a-z0-9\-_.]/gi, '_');
}

Before(async function (scenario) {
  await this.init();

  // Start Playwright tracing for this scenario
  await this.page.context().tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true
  });

  // Optionally store scenario name on world (if needed later)
  this._scenarioName = scenario.pickle.name;
});

After(async function (scenario) {
  // Ensure folder exists
  const reviewerDir = path.join(process.cwd(), 'reviewer');
  if (!fs.existsSync(reviewerDir)) {
    fs.mkdirSync(reviewerDir);
  }

  // Build file name: <scenario-name>-<timestamp>.zip
  const scenarioName = sanitizeFileName(scenario.pickle.name);
  const timestamp = Date.now();
  const traceFileName = `${scenarioName}-${timestamp}.zip`;
  const tracePath = path.join(reviewerDir, traceFileName);

  // Save trace for every scenario 
  await this.page.context().tracing.stop({ path: tracePath });
  console.log(`Trace saved: ${tracePath}`);

  await this.cleanup();
});
