class LoginPage {
    constructor(page){
        this.page=page
        this.Base_URL = 
        this.usernameInput = page.getByRole('textbox', { name: 'Username' })
        this.passwordInput = page.locator("#password")
        this.loginButton = page.getByRole('button')
    }

    async Open (){
        await this.page.goto("/")
    }

    async loginApplication (Username , Password){
        await this.usernameInput.fill(Username)
        await this.passwordInput.fill(Password)
        await this.loginButton.click() 

    }

}
module.exports={LoginPage}