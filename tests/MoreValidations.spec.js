const {test, expect} = require("@playwright/test");


// test.describe.configure({mode:"parallel"});
// This will run all the test cases present in this file in parallel mode 
// test.describe.configure({mode:"serial"});
// It will run the test cases present in this file one by one, but if one fails 
// follwing tests vwill be skipped.
// We generally uses serial mode when the tests are dependent .
// If you do not give anything like these 2 codes, normally the tests execute sequentially
// and if any test cases fail in betwwen it will still execute the following ones.


test('@web Popup Validations', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://google.com");
    await page.goBack();
    await page.goForward();
    await page.goBack();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    page.on("dialog", dialog=> dialog.accept());
    await page.locator("input#confirmbtn").click();
    await page.locator("button#mousehover").hover();

    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.getByRole("link", {name:'All Access plan'}).click();
    const textCheck = await framesPage.getByText("13,522").textContent();
    console.log(textCheck);

});


test ("Screenshot validation", async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path :'partialScreenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path : 'screenshot.png'})
    await expect(page.locator("#displayed-text")).toBeHidden();

}
);

test.skip("Visual Comparision Validation", async ({page}) => {
    await page.goto("https://google.com");
    expect(await page.screenshot()).toMatchSnapshot("landing.png")
});