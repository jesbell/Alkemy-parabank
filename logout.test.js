const { test, expect } = require('@playwright/test');


test('Completar y verificar formulario en DemoQA', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  
  await page.fill('.login .input[name="username"]', 'Pedritogomez');
  await page.fill('.login .input[name="password"]', '123456');

  await page.click('.login .button[type="submit"]');

    // Validar que la URL cambió a la de "overview"
  await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');

  //validar logeo llegando a la url
await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');


  //hacer logout y validar cambio de URL
  await page.click('text=Log Out');
  await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');

});