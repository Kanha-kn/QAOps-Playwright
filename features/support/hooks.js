const {chromium} = require("@playwright/test");
const {PageObjectManager} = require('../../pageobjects/PageObjectManager.js');
const {Before, After, BeforeStep, AfterStep, Status} = require("@cucumber/cucumber");


Before(async function () {
    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.pageObjectManager = new PageObjectManager(this.page);
});

After({tags: "@Validation"}, function () {
  console.log("I am the last one to execute");
});

BeforeStep(function () {
  console.log("I am the one who is executed before each step")
});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        await this.page.screenshot({path: 'cc_screenshot.png'});
    }
});

// Hooks are used for setup and teardown the environment before and after each scenario.

// If you have some setup / teardown that needs to be done before or after all scenarios,use BeforeAll / AfterAll.

// If you have some code execution that needs to be done before or after all steps,use BeforeStep / AfterStep. 

// If you have some setup / teardown that needs to be done before or after each scenarios,use Before / After.


