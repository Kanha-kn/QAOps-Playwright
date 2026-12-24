const excelJs = require("exceljs");
const {test, expect} = require("@playwright/test")
const workBook = new excelJs.Workbook();

async function WriteExcelTest (searchText, replaceText, change, filePath) {
    
await workBook.xlsx.readFile(filePath)
const workSheet = workBook.getWorksheet("Sheet1");
const output = await readExcel(workSheet, searchText);



const cell = workSheet.getCell(output.row, output.column + change.colChange);
cell.value = replaceText;
await workBook.xlsx.writeFile(filePath);

};

async function readExcel (workSheet, searchText) {
    let output = {row:-1, column:-1};
    workSheet.eachRow( (row, rowNumber) => 
    {
        row.eachCell( (cell, colNumber) => 
        {
            if(cell.value === searchText)
            {
                console.log('row numkber is', rowNumber);
                console.log('column number is', colNumber);

                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });


    return output;
};

// change mago price to 350
// WriteExcelTest("Mango", 350, {rowChange:0, colChange:2}, "excelTest.xlsx");

test ('Upload Download Excel validation', async ({page}) =>
{
    const searchText = "Mango";
    const updatedValue = '350';
    const filePath = "C:/Users/kanha/Downloads/download.xlsx";
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    // await page.locator("#downloadButton").click();
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", {name:'Download'}).click();
    const download = await downloadPromise;
    await download.saveAs(filePath);
    await WriteExcelTest(searchText, updatedValue, {rowChange:0, colChange:2}, filePath);
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(filePath);
    
    const searchTextLocator = page.getByText(searchText);
    const desiredRow = page.getByRole("row").filter({has : searchTextLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedValue);    

});

