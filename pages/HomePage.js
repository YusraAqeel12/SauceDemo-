class HomePage {
    constructor(page){
        this.page=page
        this.ProductCard=page.getByText('Sauce Labs Backpack', { exact: true })
        this.productdetailcart=page.getByRole('button', { name: 'Add to cart' })
        this.cartlogo=page.getByRole('button', { name: 'Cart, 1 items' })
        this.checkoutbutton = page.getByRole('button', { name: 'Checkout' })
    }

    async AddProduct (){
        await this.ProductCard.click ()
        await this.productdetailcart.click ()
    }

    async AddToCart (){
        await this.cartlogo.click()
        await this.checkoutbutton.click()
    }
}
module.exports={HomePage}