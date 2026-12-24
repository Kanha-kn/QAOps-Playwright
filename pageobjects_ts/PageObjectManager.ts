import {LoginPage} from './LoginPage.ts';
import {DashboardPage} from './DashboardPage.ts';
import { OrdersReviewPage } from './OrdersReviewPage.ts';
import { OrdersHistoryPage } from './OrdersHistoryPage.ts';
import {Page} from '@playwright/test';

export class PageObjectManager{

    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    ordersReviewPage: OrdersReviewPage;
    ordersHistoryPage: OrdersHistoryPage;

    constructor(page: Page)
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