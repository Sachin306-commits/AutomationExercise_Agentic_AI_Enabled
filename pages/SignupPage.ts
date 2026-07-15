import { expect, Locator, Page } from '@playwright/test';

export type SignupData = {
  baseUrl: string;
  newUserSignup: {
    name: string;
    email: string;
  };
  accountInfo: {
    title: 'Mr' | 'Mrs';
    name: string;
    email: string;
    password: string;
    dateOfBirth: {
      day: string;
      month: string;
      year: string;
    };
    newsletter: boolean;
    specialOffers: boolean;
  };
  addressInfo: {
    firstName: string;
    lastName: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
  };
};

export class SignupPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openHome(baseUrl: string): Promise<void> {
    await this.page.goto(baseUrl);
    await expect(this.page).toHaveURL(/automationexercise\.com/);
  }

  async openSignupLogin(): Promise<void> {
    await this.page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(this.page.getByText('New User Signup!')).toBeVisible();
  }

  async fillNewUserSignup(name: string, email: string): Promise<void> {
    await this.page.locator('input[data-qa="signup-name"]').fill(name);
    await this.page.locator('input[data-qa="signup-email"]').fill(email);
    await this.page.getByRole('button', { name: 'Signup' }).click();
  }

  async fillAccountInformation(data: SignupData): Promise<void> {
    await expect(this.page.getByText('Enter Account Information')).toBeVisible();

    const titleLocator =
      data.accountInfo.title === 'Mr'
        ? this.page.locator('#id_gender1')
        : this.page.locator('#id_gender2');

    await titleLocator.check();
    await this.page.locator('#name').fill(data.accountInfo.name);
    await this.page.locator('#email').fill(data.accountInfo.email);
    await this.page.locator('#password').fill(data.accountInfo.password);

    await this.page.locator('#days').selectOption(data.accountInfo.dateOfBirth.day);
    await this.page.locator('#months').selectOption(data.accountInfo.dateOfBirth.month);
    await this.page.locator('#years').selectOption(data.accountInfo.dateOfBirth.year);

    if (data.accountInfo.newsletter) {
      await this.page.locator('#newsletter').check();
    }

    if (data.accountInfo.specialOffers) {
      await this.page.locator('#optin').check();
    }
  }

  async fillAddressInformation(data: SignupData): Promise<void> {
    await this.page.locator('#first_name').fill(data.addressInfo.firstName);
    await this.page.locator('#last_name').fill(data.addressInfo.lastName);
    await this.page.locator('#company').fill(data.addressInfo.company);
    await this.page.locator('#address1').fill(data.addressInfo.address1);
    await this.page.locator('#address2').fill(data.addressInfo.address2);
    await this.page.locator('#country').selectOption({ label: data.addressInfo.country });
    await this.page.locator('#state').fill(data.addressInfo.state);
    await this.page.locator('#city').fill(data.addressInfo.city);
    await this.page.locator('#zipcode').fill(data.addressInfo.zipcode);
    await this.page.locator('#mobile_number').fill(data.addressInfo.mobileNumber);
  }

  async createAccount(): Promise<void> {
    await this.page.getByRole('button', { name: 'Create Account' }).click();
    await expect(this.page.getByText('Account Created!')).toBeVisible();
  }
}
