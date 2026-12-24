import {test, expect} from '@playwright/test';

test ('Playwright Special Locators', async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();//you can also use check instead of click here
    await page.getByLabel("Employed").click(); // you can also use check instead of click here
    await page.getByLabel("Gender").selectOption("Female");
    
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name:"Submit"}).click();
    console.log(await page.getByText(" The Form has been submitted successfully!.").isVisible());

    // 5 sec default timeout for expect assertions (globally)  -- we will do step level timeout here
    await expect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible({timeout:10000});

    await page.getByRole("link", {name : "Shop"}).click();
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();

});

test ('Playwright Test Level Timeout', async ({page}) => {

    test.setTimeout(60000); // time out for all the actions together in this test
    const slowExpect = expect.configure({timeout:9000});
    page.setDefaultTimeout(9000);  // action timeout in page level

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();//you can also use check instead of click here
    await page.getByLabel("Employed").click(); // you can also use check instead of click here
    await page.getByLabel("Gender").selectOption("Female");
    
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name:"Submit"}).click();
    console.log(await page.getByText(" The Form has been submitted successfully!.").isVisible());

    await slowExpect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible();
     // 5 sec default timeout for expect assertions (globally) - Step Level -- Test level at the top

    await page.getByRole("link", {name : "Shop"}).click({timeout:15000});   // step level action timeout
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop Name");
    // Suppose there are 2 more asertions which takes around 6 to 8 secs
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click();
});