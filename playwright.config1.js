// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries: 1,
  workers: 2, // It will using 2 worker/file at a time,
  //  you can twik this to any number you want to run parallely
  
  timeout: 30*1000,
  expect: {timeout: 5*1000},
  reporter: "html",
  projects: [
    {
      name : 'safari_extension',
      use: {
              browserName: "webkit",
              headless: false,
              actionTimeout: 10 * 1000,   
              navigationTimeout: 30 * 1000, 
              screenshot: "retain-on-failure",
              video: "retain-on-failure", 
              trace: "retain-on-failure", 
              // ...devices["iPhone 11"]
            }
    },

    {
      name : 'chrome_extension',
      use: {
              browserName: "chromium",
              headless: false,
              actionTimeout: 10 * 1000,   
              navigationTimeout: 30 * 1000, 
              screenshot: "retain-on-failure", 
              video: "retain-on-failure", 
              trace: "retain-on-failure",
              ignoreHttpsError: true, // It accepts the ssl certificaton error and proceed to advance 
              Permissions: ['geolocation'] // pop-ups for location will be handled by playwright
              // viewport: {width:720, height:720}
              // ...devices["Galaxy S5"]
            }
    },
  ] 

});

module.exports = config


