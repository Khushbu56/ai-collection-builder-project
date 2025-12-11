import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:5173'
const API_URL = 'http://localhost:3001'

test.describe('Collection Builder Wizard', () => {
  test('happy path: user creates a wedding gift collection', async ({
    page,
  }) => {
    // Navigate to the application
    await page.goto(BASE_URL)

    // Click on "Group Gifts" card
    await page.click('text=Group Gifts')

    // Should navigate to wizard
    await expect(page).toHaveURL(/\/wizard/)

    // Wait for the input form
    await page.waitForSelector('textarea[name="prompt"]')

    // Type a wedding gift prompt
    await page.fill('textarea[name="prompt"]', 'Wedding gift for Sarah and Mike')

    // Click "Get Started" button
    await page.click('button:has-text("Get Started")')

    // Wait for loading
    await page.waitForSelector('text=Loader', { state: 'attached', timeout: 5000 })

    // Wait for templates to appear
    await page.waitForSelector('text=Wedding Gift', { timeout: 5000 })

    // Verify templates are displayed
    const templates = await page.locator('text=Wedding Gift').count()
    expect(templates).toBeGreaterThan(0)

    // Click on a template
    await page.click('text=Wedding Gift')

    // Verify we're on the template page
    await page.waitForSelector('text=Wedding Gift Donation Help')

    // Select a donation amount
    await page.click('button:has-text("$50")')

    // Verify the button is selected (has orange background)
    const selectedButton = page.locator('button:has-text("$50")')
    await expect(selectedButton).toHaveClass(/bg-orange/)
  })

  test('suggestion chips work', async ({ page }) => {
    await page.goto(`${BASE_URL}/wizard`)

    // Click "Baby Shower" suggestion
    await page.click('button:has-text("Baby Shower")')

    // Wait for loading and templates
    await page.waitForSelector('text=Baby Shower Gift', { timeout: 5000 })

    // Verify feedback message
    await expect(page.locator('text=baby shower')).toBeVisible()
  })

  test('error handling works', async ({ page }) => {
    await page.goto(`${BASE_URL}/wizard`)

    // Fill with error trigger word
    await page.fill('textarea[name="prompt"]', 'error')

    // Submit
    await page.click('button:has-text("Get Started")')

    // Wait for loading and then error
    await page.waitForSelector('text=Something went wrong', { timeout: 5000 })

    // Verify retry button
    await expect(page.locator('button:has-text("Retry")')).toBeVisible()
  })
})
