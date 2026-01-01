import {test} from "@playwright/test";
import LoginPage from "../pages/LoginPage";


test('Login Test', async ({page}) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername('msnloco247828@agentforce.com');
    await loginPage.fillPassword('30097804a');
    
    const homePage = await loginPage.clickLoginButton();
    await homePage.expectServiceTitleVisible();
})