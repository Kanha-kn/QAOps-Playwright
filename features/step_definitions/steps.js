const {Given, When, Then} = require("@cucumber/cucumber");
const {expect} = require("@playwright/test");

Given('A login to Ecooomerce application with {string} and {string}', {timeout: 30*1000}, async function (username, password) {

    this.username = username;
    const loginPage = this.pageObjectManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(this.username, password);
});


When('add {string} to cart', async function (productName) {
    const dashboardPage = this.pageObjectManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCartPage();
});


Then('verify {string} is displayed in the cart', async function (productName) {
    this.ordersReviewPage = this.pageObjectManager.getOrdersReviewPage();
    await this.ordersReviewPage.selectedProductConfirmation(productName);
});


When('Enter valid details and place the order', async function () {
    await this.ordersReviewPage.goToCheckoutPage();
    await this.ordersReviewPage.countrySelection();
    this.orderId = await this.ordersReviewPage.orderSubmitAndOrderIdGenaration(this.username);
});


Then('Verify order is present in the orderhistory', async function () {
    const ordersHistoryPage = this.pageObjectManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderId(this.orderId);
});


Given('A login to EcooomercePractice application with {string} and {string}', async function (username, password) {

    const userName = this.page.locator("input#username");
    const signIn = this.page.locator("input#signInBtn");
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    await userName.fill(username);
    await this.page.locator("[name = 'password']").fill(password);
    await signIn.click();
});

Then('verify error message is displayed', async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});

    