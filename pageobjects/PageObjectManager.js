const {LoginPage} = require("./LoginPage.js");
const {DashboardPage}= require("./DashboardPage.js");
const {OrdersReviewPage} =  require("../pageobjects/OrdersReviewPage.js");
const {OrdersHistoryPage} = require("../pageobjects/OrdersHistoryPage.js")

class PageObjectManager{

    constructor(page)
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.ordersReviewPage = new OrdersReviewPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getDashboardPage()
    {
        return this.dashboardPage;
    }

    getOrdersReviewPage()
    {
        return this.ordersReviewPage;
    }

    getOrdersHistoryPage()
    {
        return this.ordersHistoryPage;
    }
}

module.exports = {PageObjectManager};