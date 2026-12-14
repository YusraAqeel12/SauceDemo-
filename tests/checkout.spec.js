const {test , expect} = require('@playwright/test')
const {CheckoutPage} = require('../pages/CheckoutPage')
const { beforeEach } = require('node:test')
const { LoginPage } = require('../pages/LoginPage')
const { HomePage } = require('../pages/HomePage')

test.beforeEach( async ({page})=>{
    const loginpage = new LoginPage(page)
    await loginpage.Open()
    await loginpage.loginApplication('standard_user' , 'secret_sauce')
})

test.beforeEach( async({page})=>{
    const homepage = new HomePage(page)
    await homepage.AddProduct()
    await homepage.AddToCart()
})
test ('Checkout the application and enter details' , async ({page}) =>{
    const checkoutpage = new CheckoutPage(page)
    await checkoutpage.CheckoutDetails('Ali ' , 'nadeem' , '84773')
    await checkoutpage.checkoutbutton()
    await expect(checkoutpage.completeheader).toContainText('Checkout: Complete!')
    
})