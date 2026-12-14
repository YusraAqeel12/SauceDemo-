const {test , expect} = require('@playwright/test')
const {HomePage} = require('../pages/HomePage')
const { LoginPage } = require('../pages/LoginPage')

test.beforeEach (async ({page}) =>{
    const loginPage = new LoginPage(page)
    await loginPage.Open()
    await loginPage.loginApplication('standard_user' , 'secret_sauce')
})

test ('Add Product and checkout' , async ({page}) =>{
    const homepage = new HomePage(page)
    await homepage.AddProduct()
    await homepage.AddToCart()
    await expect(homepage.checkoutbutton).toHaveCount(1)
})