const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage')

test ('Login with valid creds' , async ({page}) => {
    const loginPage = new LoginPage(page)
    await loginPage.Open()
    await loginPage.loginApplication('standard_user' , 'secret_sauce')
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    
    
})