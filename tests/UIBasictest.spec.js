const {test, expect} = require('@playwright/test')

test ("@web First Playwright Test", async ({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator("input#username");
    const signIn = page.locator("input#signInBtn");
    const cardTitle = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    // CSS, Xpath
    await userName.fill("kanha4567");
    await page.locator("[name = 'password']").fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());
    const allTitles = await cardTitle.allTextContents();
    console.log(allTitles);
});

test ("@web UI Controls", async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("input#username");
    const signIn = page.locator("input#signInBtn");
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']")
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    console.log(await documentLink.textContent());
    await expect(documentLink).toHaveAttribute("class", "blinkingText");


    // await page.pause(); // it pauses the action and also sends a playwright inspector
    // When we will use assertions there is no need of pause 
    // which have all the execution log and a resume button to resume the action

});


test ("Child Windows handling", async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("input#username");
    const documentLink = page.locator("[href*='documents-request']")

    const [newPage] = await Promise.all(
    [context.waitForEvent("page"), // Listen for any new page pending, rejected, fulfilled
    await documentLink.click(),
    ]); // new page is opened

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    await userName.fill(domain);
    // await page.pause();
    console.log(await userName.inputValue());

});