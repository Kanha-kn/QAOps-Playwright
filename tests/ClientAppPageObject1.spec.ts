import {test, expect} from '@playwright/test';
import {customTest} from '../utils_ts/test-base.ts';
import { PageObjectManager } from '../pageobjects_ts/PageObjectManager.ts';

// JSON -> String -> JavaScript Object
const dataSet = JSON.parse(JSON.stringify(require("../utils/ClientAppPageObjectTestData.json")));

for (const data of dataSet) {
test (`@web Client App Login for ${data.productName}`, async ({page})=>
{
    const pageObjectManager = new PageObjectManager(page);

    const loginPage = pageObjectManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.email, data.pass);
   
    const dashboardPage = pageObjectManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCartPage();

    const ordersReviewPage = pageObjectManager.getOrdersReviewPage();
    await ordersReviewPage.selectedProductConfirmation(data.productName);
    await ordersReviewPage.goToCheckoutPage();
    await ordersReviewPage.countrySelection();
    const orderId = await ordersReviewPage.orderSubmitAndOrderIdGenaration(data.email);

    const ordersHistoryPage = pageObjectManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderId(orderId);

});

};


// for fixture based test data

customTest (`Client App Login for `, async ({page, testDataForOrder})=>
{
    const pageObjectManager = new PageObjectManager(page);

    const loginPage = pageObjectManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.email, testDataForOrder.pass);
   
    const dashboardPage = pageObjectManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.productName);
    await dashboardPage.navigateToCartPage();

    const ordersReviewPage = pageObjectManager.getOrdersReviewPage();
    await ordersReviewPage.selectedProductConfirmation(testDataForOrder.productName);
    await ordersReviewPage.goToCheckoutPage();
});


// Test Files will run in parallel mode.
// Individual test cases in a test File will run in sequence mode.
////////////////////////////////////////////