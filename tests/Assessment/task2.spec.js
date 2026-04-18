import {test,expect} from '@playwright/test';


test('Task 2',async({page})=>{
    await page.goto('https://vinothqaacademy.com/demo-site/',{waitUntil:'load'});
    await expect(page).toHaveURL('https://vinothqaacademy.com/demo-site/');
    await expect(page).toHaveTitle(/Vinoth/);

    await page.getByLabel('First Name  ').fill('Praburam');
    await expect(page.getByLabel('First Name  ')).toHaveValue('Praburam');

    await page.getByLabel('Last Name  ').fill('M');
    await expect(page.getByLabel('Last Name  ')).toHaveValue('M');

    await page.locator('//input[@id="vfb-31-1"]').check();
    await expect(page.locator('//input[@id="vfb-31-1"]')).toBeChecked();

    await page.getByLabel('Java').check();
    await expect(page.getByLabel('Java')).toBeChecked();

    await page.getByLabel('Street Address').fill('Zakir B');
    await expect(page.getByLabel('Street Address')).toHaveValue('Zakir B');

    await page.getByLabel('Apt, Suite, Bldg. (optional)').fill('CU');
    await expect(page.getByLabel('Apt, Suite, Bldg. (optional)')).toHaveValue('CU');

    await page.getByLabel('City').fill('Mohali');
    await expect(page.getByLabel('City')).toHaveValue('Mohali');

    await page.getByLabel('Postal / Zip Code').fill('140413');
    await expect(page.getByLabel('Postal / Zip Code')).toHaveValue('140413');

    await page.getByLabel('State / Province / Region').fill('Punjab');
    await expect(page.getByLabel('State / Province / Region')).toHaveValue('Punjab');

    await page.locator('//select[@id="vfb-13-country"]').selectOption({value:'India'});
    await expect(page.locator('//select[@id="vfb-13-country"]')).toHaveValue('India');

    await page.getByLabel('Email  ').fill('prabulm10@gmail.com');
    await expect(page.getByLabel('Email  ')).toHaveValue('prabulm10@gmail.com');

    await page.locator('//select[@id="vfb-16-hour"]').selectOption({value:'10'});
    await expect(page.locator('//select[@id="vfb-16-hour"]')).toHaveValue('10');
    await page.locator('//select[@id="vfb-16-min"]').selectOption({value:'30'});
    await expect(page.locator('//select[@id="vfb-16-min"]')).toHaveValue('30');

    await page.getByLabel('Mobile Number ').fill('9876543210');
    await expect(page.getByLabel('Mobile Number ')).toHaveValue('9876543210');

    await page.getByLabel('Enter your query ').fill('Nothing');
    await expect(page.getByLabel('Enter your query ')).toHaveValue('Nothing');

    await page.locator('//input[@id="vfb-3"]').fill('33');
    await expect(page.locator('//input[@id="vfb-3"]')).toHaveValue('33');

    await page.locator('//input[@id="vfb-4"]').click();

    await expect(page).toHaveScreenshot('Assessment/screenshot/task2.png');
})