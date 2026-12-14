Two types of files used in Playwirght pom 
js file contains locators and actions 
spec file contains test cases 


const loginPage = new LoginPage(page);
When JavaScript executes this statement:
1. It creates an object called loginPage.
2. It calls the constructor automatically.
3. It passes the Playwright page into the constructor.
4. this.page = page stores that page inside the object
1. We create an object called loginPage.
2. We use the LoginPage class.
3. We pass the browser page into its constructor.
4. Now we can access all methods defined inside LoginPage


Create .env file 
run npm install dotenv
make changes in playwright.congif.js file
