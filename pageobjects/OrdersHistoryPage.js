const {page, expect} = require("@playwright/test");
class OrdersHistoryPage{

    constructor(page)
    {
        this.myOrders = page.locator("button[routerlink*='myorders']");
        this.orderPageLoader = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.orderDetails = page.locator(".col-text");
    }

    async searchOrderId(orderId)
    {
        await this.myOrders.click();
        await this.orderPageLoader.waitFor();
        for(let i=0; i< await this.rows.count(); ++i)
        {
            const rowOrderId = await this.rows.nth(i).locator("th").textContent();
            if(orderId.includes(rowOrderId))
            {
                await this.rows.nth(i).locator("button").nth(0).click();
                break;
            }
        }
        const orderIdDetails = await this.orderDetails.textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
    }
}


module.exports = {OrdersHistoryPage}