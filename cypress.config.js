const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'vqev3q',
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
