class CheckoutPage {
    constructor(page){
        this.page=page
        this.firstnamefield=page.getByRole('textbox', { name: 'First Name' })
        this.lastnamefield =page.getByRole('textbox', { name: 'Last Name' })
        this.zipcodefield = page.getByRole('textbox', { name: 'Zip/Postal Code' })
        this.continuebutton = page.locator('[data-test="continue"]')
        this.finishbutton = page.getByRole('button', { name: 'Finish' })
        this.completeheader=page.getByText('Checkout: Complete!', { exact: true })


    }

    async CheckoutDetails (firstname , lastname , zipcode ){
        await this.firstnamefield.fill(firstname)
        await this.lastnamefield.fill(lastname)
        await this.zipcodefield.fill(zipcode)
    }

    async checkoutbutton (){
        await this.continuebutton.click()
        await this.finishbutton.click()
    }
}
module.exports={CheckoutPage}