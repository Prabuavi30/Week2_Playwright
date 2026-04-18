import { test, expect } from '@playwright/test';

test('Task 1', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form', { waitUntil: 'load' });
    await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');
    await expect(page).toHaveTitle(/demosite/);

    await page.locator('//input[@id="firstName"]').fill('Praburam');
    await page.locator('//input[@id="lastName"]').fill('M');
    await expect(page.locator('#firstName')).toHaveValue('Praburam');

    await page.getByPlaceholder('name@example.com').fill('prabulm20@gmail.com');
    await expect(page.locator('#userEmail')).toHaveValue('prabulm20@gmail.com');

    await page.getByLabel('Male', { exact: true }).check();
    await expect(page.locator('#gender-radio-1')).toBeChecked();

    await page.locator('//input[@id="userNumber"]').fill('9876543210');
    await expect(page.locator('#userNumber')).toHaveAttribute('id', 'userNumber');
    await expect(page.locator('#userNumber')).toHaveValue('9876543210');

    await page.locator('//div[@class="subjects-auto-complete__input-container css-19bb58m"]/child::input').fill('Maths');
    await page.keyboard.press('Enter');
    await expect(page.locator('.subjects-auto-complete__multi-value__label')).toHaveText('Maths');

    await page.getByLabel('Sports', { exact: true }).check();
    await page.getByLabel('Reading', { exact: true }).check();
    await page.getByLabel('Music', { exact: true }).check();
    await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();
    await expect(page.locator('#hobbies-checkbox-2')).toBeChecked();
    await expect(page.locator('#hobbies-checkbox-3')).toBeChecked();

    await page.getByPlaceholder('Current Address').fill('CU');
    await expect(page.locator('#currentAddress')).toHaveValue('CU');

    await page.locator('//input[@id="react-select-3-input"]').click();
    await page.keyboard.press('Enter');

    await page.locator('//input[@id="react-select-4-input"]').click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await page.getByRole('button', { name: 'Submit' }).click();

    await page.screenshot({ path: 'Assessment/screenshot/task1.png' });
    // await expect(page).toHaveScreenshot('Assessment/screenshot/task1.png');
});