import { Page,expect,} from "@playwright/test";
class LoginPage{
    readonly page: Page;

    constructor(page: Page){
        this.page=page;
    }
     elements={
        signinWithGoogle:()=> this.page.getByRole('button', { name: 'Sign in with Google' }),
        EmailInput:()=>this.page.getByPlaceholder('Your email'),
        EmailErrorBox:()=>this.page.locator('#email-error'),
        PasswordInput:()=>this.page.getByPlaceholder('Your password'),
        passwordErrorBox:()=>this.page.locator('#password-error'),
        LoginButton:()=>this.page.getByRole('button', { name: 'Login' }),
        loginErr:()=>this.page.getByTestId('#login-error'),
        RegisterLink:()=>this.page.getByRole('link', { name: 'Register your account' }),
        forgotPasswordLink:()=>this.page.getByRole('link', { name: 'Forgot your password?' }),
    }
async NetworkAssertionForLogin(){
    const Responsecheck= await this.page.waitForResponse((response) => response.url().includes('/api/v1/auth/login') && response.status() === 200);
     expect(Responsecheck.ok()).toBeTruthy();
}
async ErrorAssertionForLogin(){
    await expect(this.elements.loginErr()).toBeVisible();

}
    async login(email:string,password:string){
        await this.elements.EmailInput().fill(email);
        await this.elements.PasswordInput().fill(password);
        await this.elements.LoginButton().click();
        await this.NetworkAssertionForLogin();
    }
    async failedLogin(email:string,password:string){
        await this.elements.EmailInput().fill(email);
        await this.elements.PasswordInput().fill(password);
        await this.elements.LoginButton().click();
        await this.ErrorAssertionForLogin();
    }
    async LoginwithGoogle(){
        const popuppromise= this.page.waitForEvent('popup');
        await this.elements.signinWithGoogle().click();
    }

}   
export default LoginPage;