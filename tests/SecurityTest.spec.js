const {customtest} = require("../utils/fixtures.js");
const {page, expect} = require("@playwright/test");



customtest("Security Test Request Intercept", async ({authenticatedPage}) => 
{

    // Login and reach orders page

    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route => 
        {
            await route.continue({url : 
                'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b1d7ad2f1e24e33a3f72b42'
            });

        }
    );
    
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("button:has-text('View')").first().click();
    await authenticatedPage.pause();
    await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();

});