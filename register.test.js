const{test, expect}=require('@playwright/test');

test('Dejar password vacío', async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');
    await page.fill('input[id="customer.firstName"]', 'Pedro' );
    await page.fill('input[id="customer.lastName"]', 'Picapiedra' );
    await page.fill('input[id="customer.address.street"]', 'Las Rosalías #8191' );
    await page.fill('input[id="customer.address.city"]', 'Piedradura' );
    await page.fill('input[id="customer.address.state"]', 'Edad de Piedra' );
    await page.fill('input[id="customer.address.zipCode"]', '7168172' );
    await page.fill('input[id="customer.phoneNumber"]', '987654321' );
    await page.fill('input[id="customer.ssn"]', '987654321' );
    await page.fill('input[id="customer.username"]', '987654321' );
    await page.fill('input[id="customer.password"]', '' );
    await page.fill('input[id="repeatedPassword"]', 'JYjnmna' );

    await page.click('input[value="Register"]');
    const requireMsg = await page.locator('span[id="customer.password.errors"]').textContent();
    expect(requireMsg).toContain('Password is required.');

});

test('Registro exitoso', async({page})=>{ // Al ejecutar este test por segunda vez falla ya que user ya está registrado.
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');
    await page.fill('input[id="customer.firstName"]', 'Pedro' );
    await page.fill('input[id="customer.lastName"]', 'Picapiedra' );
    await page.fill('input[id="customer.address.street"]', 'Las Rosalías #8191' );
    await page.fill('input[id="customer.address.city"]', 'Piedradura' );
    await page.fill('input[id="customer.address.state"]', 'Edad de Piedra' );
    await page.fill('input[id="customer.address.zipCode"]', '7168172' );
    await page.fill('input[id="customer.phoneNumber"]', '987654321' );
    await page.fill('input[id="customer.ssn"]', '3543543' );
    await page.fill('input[id="customer.username"]', 'pedritopica' );
    await page.fill('input[id="customer.password"]', 'JYjnmna' );
    await page.fill('input[id="repeatedPassword"]', 'JYjnmna' );

    await page.click('input[value="Register"]');
    const requireMsg = await page.locator('div[id="rightPanel"] p').textContent();
    expect(requireMsg).toContain('Your account was created successfully. You are now logged in.');
});