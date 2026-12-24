const {test, expect, request} = require("@playwright/test");
const {customtest} = require("../utils/fixtures.js")
const loginPayLoad = {userEmail:"naman7878@gmail.com",userPassword:"Naman@7878"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let token;
let orderId;


// create order is success
customtest ("Place The order", async ({page, createOrder})=>
{
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, createOrder.token)


    await page.goto("https://rahulshettyacademy.com/client/");

    await page.locator("[routerlink*='myorders']").click();
    await page.locator("tbody").last().waitFor();

    await page.locator("tbody tr").filter({hasText :createOrder.orderId})
    .getByRole("button", {name : 'View'}).click();

    const orderIdDetails = await page.locator(".col-text").textContent();
    await page.pause();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();

});

// verify if order created is showing in the history page
// precondition - create order
