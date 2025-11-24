// cucumber.js
module.exports = {
  default: {
    require: [
      'TestFramework/Support/world.js',
      'TestFramework/Support/hooks.js',
      'TestFramework/Steps/**/*.js'
    ],
    paths: [
      'TestFramework/Features/**/*.feature'
    ],
    format: ['progress', 'html:cucumber-report.html'],
    timeout: 20000,
    publishQuiet: true
  }
};
