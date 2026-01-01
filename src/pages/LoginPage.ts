import { Page } from "@playwright/test";
import HomePage from "./HomePage";


export default class LoginPage {
    private readonly usernameInput = '#username';
    private readonly passwordInput = '#password';
    private readonly loginButton = '#Login';

    constructor(private page: Page) {

    }

    

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async fillUsername(username: string) {
        await this.page.fill(this.usernameInput, username);
    }

    async fillPassword(password: string) {
        await this.page.fill(this.passwordInput, password);
    }

  async clickLoginButton() {
    await this.page.locator(this.loginButton).click();
    // 1. Intentar esperar a la pantalla de verificación de identidad (Email)
        try {
            // Usamos una expresión regular /.../i para que no importe mayúsculas/minúsculas
            await this.page.waitForSelector('text=/Verify Your Identity/i', { timeout: 8000 });
            
            console.log('🛡️ Verificación de identidad detectada.');
            // Forzamos la pausa
            await this.page.pause(); 
        } catch (e) {
            console.log('No se detectó pantalla de código, verificando siguiente paso...');
        }

        // 2. Intentar esperar a la pantalla de registro de teléfono
        try {
            const registerHeader = this.page.getByText(/Register Your Mobile Phone/i);
            const remindMeLater = this.page.getByRole('link', { name: /Remind Me Later/i });

            // Esperamos a que el encabezado aparezca
            await registerHeader.waitFor({ state: 'visible', timeout: 5000 });
            
            console.log('📱 Saltando registro de teléfono...');
            await remindMeLater.click();
        } catch (e) {
            console.log('No se detectó pantalla de registro de teléfono.');
        }

        const homePage = new HomePage(this.page);
        return homePage;
    }

}