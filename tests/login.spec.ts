import test from "@playwright/test";
import LoginPage from "./pom/pages/loginpage.pom";
test.describe('Login Page Tests', () => {
    test('Login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await page.goto('https://practicesoftwaretesting.com/login');
       // await loginPage.login()
    });
})