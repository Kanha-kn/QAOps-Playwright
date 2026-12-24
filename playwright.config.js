// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  workers: 4,
  retries: 1, // Failed tests will run again
  // 1 means it will run again 1 time, you can put any number out there
  
  timeout: 30*1000, // Time out for all tests
  expect: {
    timeout: 5*1000 // time out for assertions validations
  },

  reporter: "html", // after run steps the output report format

  use: {
    browserName: "chromium",
    headless: false,
    actionTimeout: 10 * 1000,   // This is the timeout for each action
    navigationTimeout: 30 * 1000,  // for navigating
    screenshot: "retain-on-failure", // captures screenshot of each execution step // same with this also like trace
    // on/ off/ retain-on-failure
    trace: "retain-on-failure", // if it is on prepares log of each step // if off no log at all
    video: "retain-on-failure", 
    
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  },

});

module.exports = config


