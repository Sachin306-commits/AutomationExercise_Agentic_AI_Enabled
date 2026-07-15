import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { SignupData, SignupPage } from '../pages/SignupPage';

function getSignupData(): SignupData {
  const filePath = path.resolve(__dirname, '../utility/signupData.json');
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as SignupData;
}

test('SCRUM_101: new user signup with account details and address information', async ({ page }) => {
  const data = getSignupData();
  const signupPage = new SignupPage(page);

  await signupPage.openHome(data.baseUrl);
  await signupPage.openSignupLogin();
  await signupPage.fillNewUserSignup(data.newUserSignup.name, data.newUserSignup.email);
  await signupPage.fillAccountInformation(data);
  await signupPage.fillAddressInformation(data);
  await signupPage.createAccount();

  await expect(page.getByText('Account Created!')).toBeVisible();
});
