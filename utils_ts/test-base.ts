import {test as baseTest} from "@playwright/test";

interface TestDataForOrder {
    email: string;
    pass: string;
    productName: string;
};

export const customTest = baseTest.extend<{testDataForOrder: TestDataForOrder}>(
    {
        testDataForOrder :
        {
            email : "naman7878@gmail.com",
            pass : "Naman@7878",
            productName : "ZARA COAT 3"
        }
    }
);