const {test, expect}= require('@playwright/test');

test('realizar una transferencia exitosa', async({page}) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.fill('input.input[name="username"]', 'Pedritogomez');
    await page.fill('[name="password"]', '123456');
    await page.click('input[value="Log In"]');
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm'); 
    await page.click('text=Transfer Funds'); // Selecciona opcion "Transfer Funds"
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/transfer.htm'); // Verifica que cambio de página a la correcta
    await page.fill('#amount', '500');
    await page.selectOption('#fromAccountId', '28107'); // Selecciona la cuenta de origen con  valor 28107
    await page.selectOption('#toAccountId', '28107'); // Selecciona la cuenta de destino con  valor 28107
    await page.click('input[value="Transfer"]'); // Realizar click en el boton transfer para transferir

    await expect(page.locator('h1.title:has-text("Transfer Complete!")')).toBeVisible(); // Verifica titulo de transferencia completa

    const mensajeEsperado = '$500.00 has been transferred from account #28107 to account #28107.';
    await expect(page.locator('p:has(span#amountResult)')).toHaveText(mensajeEsperado); // Verifica mensaje esperado

    await expect(page.locator('text=See Account Activity for more details.')).toHaveText('See Account Activity for more details.');


})