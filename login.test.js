//Maritza Fajardo - QA
//Joselyn González - JP
//Maribel García - Dev
//Alejandra Haro - Dev 


const{test, expect}=require('@playwright/test');

test('Login vacío', async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    await page.click('input[value="Log In"]');
    const errorMsg = await page.locator('.error').textContent();
    expect(errorMsg).toContain('Please enter a username and password.');

});