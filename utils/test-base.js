const {test: base} = require("@playwright/test");

exports.customtest = base.test.extend(
    {
        testDataForOrder :
        {
            email : "naman7878@gmail.com",
            pass : "Naman@7878",
            productName : "ZARA COAT 3"
        }
    }
);