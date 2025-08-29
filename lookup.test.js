const{test, expect}=require('@playwright/test');

test('Enviar customer info que no existe para recuperar login info', async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/lookup.htm');
    await page.fill('#firstName', 'Pedro' );
    await page.fill('#lastName', 'Picapiedra' );
    await page.fill('input[id="address.street"]', 'Las Rosalías #8191' );
    await page.fill('input[id="address.city"]', 'Piedradura' );
    await page.fill('input[id="address.state"]', 'Edad de Piedra' );
    await page.fill('input[id="address.zipCode"]', '7168172' );
    await page.fill('#ssn', '987654321' );

    await page.click('input[value="Find My Login Info"]');
    const errorMsg = await page.locator('.error').textContent();
    expect(errorMsg).toContain('The customer information provided could not be found.');

});