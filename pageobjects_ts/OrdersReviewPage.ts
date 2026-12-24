import {Page, expect, Locator} from "@playwright/test";
export class OrdersReviewPage {

    page: Page;
    checkOut: Locator;
    countryEditBox: Locator;
    dropDown: Locator;
    userNameLocator: Locator;
    submitButton: Locator;
    tYOrder: Locator;
    orderIdDetector: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.checkOut = page.locator("text=Checkout");
        this.countryEditBox = page.locator("[placeholder*='Country']");
        this.dropDown = page.locator(".ta-results");
        this.userNameLocator = page.locator(".user__name [type='text']").first();
        this.submitButton = page.locator(".action__submit");
        this.tYOrder = page.locator(".hero-primary");
        this.orderIdDetector = page.locator("label.ng-star-inserted ");
        
    }

    async selectedProductConfirmation(productName: string)
    {
        const bool = await this.page.locator("h3:has-text('"+productName+"')").isVisible();
        expect(bool).toBeTruthy();
    }

    async goToCheckoutPage()
    {
        await this.checkOut.click();
    }

    async countrySelection()
    {
        this.countryEditBox.pressSequentially("ind", {delay:150});
        await this.dropDown.waitFor();
        const countOptions = await this.dropDown.locator("button").count();
        for(let i=0; i<countOptions; i++)
        {
            const text = await this.dropDown.locator("button").nth(i).textContent();
            if(text === " India")
            {
                // click operation
                await this.dropDown.locator("button").nth(i).click();
                break;
            }
        }

    }

    async orderSubmitAndOrderIdGenaration(email: string)
    {
        expect(this.userNameLocator).toHaveText(email);
        await this.submitButton.click();
        expect(this.tYOrder).toHaveText(" Thankyou for the order. ");
        const orderId = await this.orderIdDetector.textContent();
        console.log(orderId);
        return orderId;
    }


}

module.exports = {OrdersReviewPage};