const {test : base, request, expect} = require("@playwright/test");


const loginPayLoad = {userEmail:"naman7878@gmail.com",userPassword:"Naman@7878"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.test.extend(
    {
        authenticatedPage : async ({browser}, use) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("input#userEmail").fill("naman7878@gmail.com");
    await page.locator("input#userPassword").fill("Naman@7878");
    await page.locator("input#login").click();
    await page.locator(".card-body [style*='text-transform']").last().waitFor();
    await use(page);
    // Tear down code
    await context.close();
    },

        createOrder : async ({}, use) => 
        {
            // API Login
                const apiContext = await request.newContext();
                const loginResponse = await apiContext.post(
                    "https://rahulshettyacademy.com/api/ecom/auth/login",
                    {
                        data:loginPayLoad
                    }
                );
            
                await expect(loginResponse.ok()).toBeTruthy();
                const loginResponseJson = await loginResponse.json();
                const token = loginResponseJson.token;
                console.log(token);
            
                // Order Id Creation is success
            
                const orderResponse = await apiContext.post(
                    "https://rahulshettyacademy.com/api/ecom/order/create-order",
                    {
                        data : orderPayLoad,
                        headers : {
                            'authorization' : token,
                            'content-type' : 'application/json' 
                        }
                    }
                );
                const orderResponseJson = await orderResponse.json();
                console.log(orderResponseJson);
                const orderId = orderResponseJson.orders[0];

                await use({token, orderId});
                // Tear down code


        },

        testDataForOrder : {
            productName : 'ADDIDAS ORIGINAL',
            userEmail : 'naman7878@gmail.com',
            userPassword : 'Naman@7878',

        },
    }
    
); 