import {Page, Locator} from "@playwright/test";
export class DashboardPage
{
    page: Page;
    products: Locator;
    productsText: Locator;
    cart: Locator;
    cartWaitForLocator: Locator;

    constructor(page: Page)
    {   
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body [style*='text-transform']");
        this.cart = page.locator("[routerlink*='cart']");
        this.cartWaitForLocator = page.locator("div li").last();

    }

    async searchProductAddCart(productName: String)
    {
        const titles = await this.productsText.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i=0; i<count; ++i)
        {
            if (await this.products.nth(i).locator("b").textContent() === productName)
            {
                // add to cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }

    async navigateToCartPage()
    {
        await this.cart.click();
        await this.cartWaitForLocator.waitFor();
    }
}

module.exports = {DashboardPage};