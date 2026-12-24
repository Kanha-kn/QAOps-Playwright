const {test, expect, request} = require("@playwright/test");
const {customtest} = require("../utils/fixtures.js");

customtest ("Fixtures Demo", async ({authenticatedPage, createOrder, testDataForOrder})=> {

    // Login to application, create order and verify order ID in history page.
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    await authenticatedPage.locator("[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").last().waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);






});