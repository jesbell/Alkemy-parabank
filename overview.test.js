const {test, expect}= require('@playwright/test');

test('Verificar Accounts Overview', async({page}) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.fill('input.input[name="username"]', 'Pedritogomez'); // Ingreso usuario
    await page.fill('[name="password"]', '123456'); // Ingreso contraseña
    await page.click('input[value="Log In"]'); // Selecciono boton Log ing para ingresar 
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');  // Verifico que si ha cambiado a la página overview

    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible(); // Verifica título Accounts Overview

    await expect(page.locator('th').nth(0)).toHaveText('Account');
    await expect(page.locator('th').nth(1)).toHaveText('Balance*');
    await expect(page.locator('th').nth(2)).toHaveText('Available Amount'); // Verificar cada encabezado de la tabla

    await expect(page.locator('tbody tr:nth-child(1) td').nth(0)).toHaveText('28107');
    await expect(page.locator('tbody tr:nth-child(1) td').nth(1)).toContainText('$115.50'); 
    await expect(page.locator('tbody tr:nth-child(1) td').nth(2)).toContainText('$115.50');// Verificar la primera fila de la tabla

    await expect(page.locator('tbody tr:nth-child(2) td').nth(0)).toHaveText('28551');
    await expect(page.locator('tbody tr:nth-child(2) td').nth(1)).toContainText('$100.00');
    await expect(page.locator('tbody tr:nth-child(2) td').nth(2)).toContainText('$100.00'); // Verificar la segunda fila de la tabla
    
         
    const totalRow = page.locator('tbody tr', { hasText: 'Total' }); // Localiza fila de total buscando el texto Total
    await expect(totalRow.locator('td').nth(0)).toHaveText('Total'); // Verifica  primera celda de esa fila tenga texto Total
    await expect(totalRow.locator('td').nth(1)).toContainText('$515.50'); // Verifica la segunda celda de esa fila que tenga el monto total

    await expect(page.locator('tfoot')).toContainText('*Balance includes deposits that may be subject to holds'); // Verificando texto en pie de tabla 


})