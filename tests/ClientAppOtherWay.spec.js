const {test, expect} = require('@playwright/test')

test.skip ("Client App Login", async ({page})=>
{
    const email = "naman7878@gmail.com"
    const productName = "ZARA COAT 3"

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Naman@7878");
    await page.getByRole("button", {name:"Login"}).click();

    // await page.waitForLoadState("networkidle");  This might be flaky in some situations
    await page.locator(".card-body [style*='text-transform']").last().waitFor();

    const titles = await page.locator(".card-body [style*='text-transform']").allTextContents();
    console.log(titles);

    await page.locator(".card-body").filter({hasText:'ZARA COAT 3'})
    .getByRole("button", {name:' Add To Cart'}).click();

    await page.getByRole("listitem").getByRole("button", {name:"Cart"}).click();

    await page.locator("div li").last().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();

    await page.getByRole("button", {name:'Checkout'}).click();


    await page.getByPlaceholder("Select Country").pressSequentially("ind", {delay:150});

    const dropDown = page.locator(".ta-results")
    await dropDown.waitFor();

    await page.getByRole("button", {name:' India'}).nth(1).click();

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);

    await page.getByText('Place Order ').click();

    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();

});
