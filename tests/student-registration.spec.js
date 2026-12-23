
const path = require('path');
const { pathToFileURL } = require('url');
const { test, expect } = require('@playwright/test');

test('Register a student with valid details', async ({ page }) => {
    await page.goto(
    pathToFileURL(path.join(__dirname, '..', 'index.html')).href
);

    await page.locator('#studentname').fill('Ananya Rao');
    await page.locator('#studentid').fill('101');
    await page.locator('#email').fill('ananya@example.com');
    await page.locator('#contact').fill('9876543210');

    await page.getByRole('button', { name: /submit/i }).click();

    await expect(page.getByText('Ananya Rao')).toBeVisible();
});

test('Reject duplicate Student ID', async ({ page }) => {
    await page.goto(
        pathToFileURL(path.join(__dirname, '..', 'index.html')).href
    );

    page.on('dialog', async dialog => {
        expect(dialog.message()).toBe('Student ID already exists!');
        await dialog.accept();
    });

    // Register the first student
    await page.locator('#studentname').fill('Ananya Rao');
    await page.locator('#studentid').fill('101');
    await page.locator('#email').fill('ananya@example.com');
    await page.locator('#contact').fill('9876543210');
    await page.getByRole('button', { name: /submit/i }).click();

    // Try registering another student with the same ID
    await page.locator('#studentname').fill('Priya');
    await page.locator('#studentid').fill('101');
    await page.locator('#email').fill('priya@example.com');
    await page.locator('#contact').fill('9876543211');
    await page.getByRole('button', { name: /submit/i }).click();
});
