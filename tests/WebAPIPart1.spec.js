const {test, expect, request} = require("@playwright/test");
const loginPayLoad = {userEmail:"naman7878@gmail.com",userPassword:"Naman@7878"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let token;
let orderId;

test.beforeAll( async ()=> 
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
    token = loginResponseJson.token;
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
    orderId = orderResponseJson.orders[0];

});


test.beforeEach( () => {



});

// beforeAll is executing once, and is executing at first of all the tests
// beforeEach executes every time before all the tests 
// supoose we have 3 test cases 1, 2, and 3.
// So, before executing 1 beforeEach will run
// before executing 2 beforeEach will run and so on.
// beforeAll runs at the start when you run the tests.


test ("@api Place The order", async ({page})=>
{
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, token)


    await page.goto("https://rahulshettyacademy.com/client/");

    await page.locator("[routerlink*='myorders']").click();
    await page.locator("tbody").last().waitFor();



    const rows = await page.locator("tbody tr");
    for(let i=0; i< await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").nth(0).click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    await page.pause();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});

// verify if order created is showing in the history page
// precondition - create order
