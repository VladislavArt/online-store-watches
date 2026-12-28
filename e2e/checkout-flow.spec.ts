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

    await page.getByPlaceholder('Иван Иванов').fill('Дмитрий Соколов')
    await page.getByPlaceholder('+7 999 123-45-67').fill('+7 999 888-77-66')
    await page.getByPlaceholder('ivan@example.com').fill('dmitry@example.com')
    await page.getByPlaceholder('Москва').fill('Краснодар')
    await page
      .getByPlaceholder('ул. Тверская, д. 1, кв. 10')
      .fill('ул. Красная, д. 15')

    const submitButton = page.getByRole('button', {
      name: /подтвердить заказ/i
    })
    await expect(submitButton).toBeEnabled()
    await submitButton.click()

    await expect(page.getByText(/заказ #\d+ успешно оформлен/i)).toBeVisible({
      timeout: 10000
    })
  })
})
