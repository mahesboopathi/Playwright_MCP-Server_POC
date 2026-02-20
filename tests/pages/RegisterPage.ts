import { Page } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async fillRegistrationForm(userData: any) {
    if (userData.gender === 'male') {
      await this.page.check('#gender-male');
    } else {
      await this.page.check('#gender-female');
    }
    await this.page.fill('#FirstName', userData.firstName);
    await this.page.fill('#LastName', userData.lastName);
    await this.page.fill('#Email', userData.email);
    await this.page.fill('#Password', userData.password);
    await this.page.fill('#ConfirmPassword', userData.confirmPassword);
  }

  async submitForm() {
    await this.page.click('#register-button');
  }

  async getSuccessMessage() {
    return this.page.textContent('.result');
  }
}
