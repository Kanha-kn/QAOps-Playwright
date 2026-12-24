const {customtest} = require("../utils/fixtures.js");

const fakePayLoadOrders = {"data":[],"message":"No Orders"};

// https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6b14705af1e24e33a3e3ca80


// browser send request // {modify} //  Api sends response // reponse renders in browser
customtest ("Network interception test", async ({authenticatedPage}) => 
{
    await authenticatedPage.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route  => {
            const actualResponse = await route.fetch();
            await route.fulfill({actualResponse, json : fakePayLoadOrders})

        }
    )
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    await authenticatedPage.pause();
    console.log(await authenticatedPage.locator(".mt-4").textContent());
    



}
);