import {Page, Locator} from '@playwright/test';
export class LoginPage {

    page: Page;
    loginButton: Locator;
    userEmail: Locator;
    password: Locator;
    dashboardWaitForLocator: Locator;

    constructor(page: Page)
    {
        this.page = page; // It will be accessed by all methods
        this.loginButton = page.locator("input#login");
        this.userEmail = page.locator("input#userEmail");
        this.password = page.locator("input#userPassword");
        this.dashboardWaitForLocator = page.locator(".card-body [style*='text-transform']").last();
    }

    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async validLogin(email: string, pass: string)
    {
        await this.userEmail.fill(email);
        await this.password.fill(pass);
        await this.loginButton.click();
        await this.dashboardWaitForLocator.waitFor();
    }
}

module.exports = {LoginPage};