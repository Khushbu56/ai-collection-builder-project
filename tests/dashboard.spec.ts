import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:5173'

test.describe('Dashboard Page', () => {
  test('displays all collection options', async ({ page }) => {
    await page.goto(BASE_URL)

    // Check for Collection section
    await expect(page.locator('text=Collection')).toBeVisible()

    // Check for all main cards
    await expect(page.locator('text=Online Shop')).toBeVisible()
    await expect(page.locator('text=Group Gifts')).toBeVisible()
    await expect(page.locator('text=Forms')).toBeVisible()
    await expect(page.locator('text=Recurring Payments')).toBeVisible()
    await expect(page.locator('text=Event Tickets')).toBeVisible()
    await expect(page.locator('text=Custom All-in-One')).toBeVisible()

    // Check for Fundraiser section
    await expect(page.locator('text=Fundraiser')).toBeVisible()
    await expect(page.locator('text=Flat Donations')).toBeVisible()
    await expect(page.locator('text=Product Sales')).toBeVisible()
  })

  test('card links navigate correctly', async ({ page }) => {
    await page.goto(BASE_URL)

    // Click Group Gifts
    await page.click('a:has-text("Group Gifts")')

    // Should navigate to wizard
    await expect(page).toHaveURL(/\/wizard/)
  })

  test('group gifts card is clickable', async ({ page }) => {
    await page.goto(BASE_URL)

    const groupGiftsCard = page.locator('text=Group Gifts').first().locator('..')

    // Check hover effect exists
    await groupGiftsCard.hover()

    // Should be clickable
    await groupGiftsCard.click()

    await expect(page).toHaveURL(/\/wizard/)
  })
})
