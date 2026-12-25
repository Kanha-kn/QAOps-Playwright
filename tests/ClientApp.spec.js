const {test, expect} = require('@playwright/test')

test ("Client App Login", async ({page})=>
{
    const email = "naman7878@gmail.com"
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3"
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("input#userEmail").fill(email);
    await page.locator("input#userPassword").fill("Naman@7878");
    await page.locator("input#login").click();
    // await page.waitForLoadState("networkidle");  This might be flaky in some situations
    await page.locator(".card-body [style*='text-transform']").last().waitFor();
    // remember waitfor only works only when there is a single macting element, so we can use first() or last()
    const titles = await page.locator(".card-body [style*='text-transform']").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i=0; i<count; ++i)
    {
        if (await products.nth(i).locator("b").textContent() === productName)
        {
            // add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }

    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").last().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:150});
    const dropDown = page.locator(".ta-results")
    await dropDown.waitFor();
    const countOptions = await dropDown.locator("button").count();
    for(let i=0; i<countOptions; i++)
    {
        const text = await dropDown.locator("button").nth(i).textContent();
        if(text === " India")
        {
            // click operation
            await dropDown.locator("button").nth(i).click();
            break;
        }
    }
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator("label.ng-star-inserted ").textContent();
    console.log(orderId);
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    for(let i=0; i< await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").nth(0).click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});


// Do not worry, this is just a small change for pull request learning