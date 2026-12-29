import { expect, test } from '@playwright/test'

test.describe('Сквозной сценарий покупки часов (E2E)', () => {
  test('пользователь открывает каталог, переходит в товар, добавляет в корзину и оформляет заказ', async ({
    page
  }) => {
    await page.goto('/')

    const firstProductLink = page.locator('a[href^="/products/"]').first()
    await expect(firstProductLink).toBeVisible({ timeout: 15000 })

    await firstProductLink.click()
    await expect(page).toHaveURL(/\/products\/\d+/)

    const addToCartButton = page.getByRole('button', {
      name: /add to cart/i
    })
    await expect(addToCartButton).toBeVisible()
    await addToCartButton.click()

    await page.goto('/order')

    await page.getByPlaceholder('Mike Ohearn').fill('Mike Ohearn')
    await page.getByPlaceholder('+1 (555) 123-4567').fill('+1 (555) 987-6543')
    await page.getByPlaceholder('mike@example.com').fill('mike@example.com')
    await page.getByPlaceholder('California').fill('California')
    await page
      .getByPlaceholder('123 Madison Ave, Apt 4B')
      .fill('742 Evergreen Terrace')

    const submitButton = page.getByRole('button', {
      name: /confirm order/i
    })
    await expect(submitButton).toBeEnabled()
    await submitButton.click()

    await expect(page.getByText(/order #\d+ placed successfully/i)).toBeVisible(
      {
        timeout: 10000
      }
    )
  })
})
