import { describe, expect, it } from 'vitest'
import { orderSchema } from './order.schema'

const validOrderData = {
  fullName: 'Иван Иванов',
  phone: '+7 999 123-45-67',
  email: 'ivan@example.com',
  city: 'Москва',
  address: 'ул. Тверская, д. 1, кв. 10',
  paymentMethod: 'card' as const,
  comment: 'Позвонить за час'
}

describe('orderSchema (Валидация формы заказа)', () => {
  it('должна успешно пропускать корректно заполненные данные', () => {
    const result = orderSchema.safeParse(validOrderData)
    expect(result.success).toBe(true)
  })

  it('должна разрешать оформление заказа без необязательного комментария', () => {
    const { comment: _comment, ...withoutComment } = validOrderData
    const result = orderSchema.safeParse(withoutComment)
    expect(result.success).toBe(true)
  })

  it('должна отклонять слишком короткое имя', () => {
    const result = orderSchema.safeParse({
      ...validOrderData,
      fullName: 'А'
    })
    expect(result.success).toBe(false)
  })

  it('должна отклонять некорректный email', () => {
    const result = orderSchema.safeParse({
      ...validOrderData,
      email: 'nepravilny-email'
    })
    expect(result.success).toBe(false)
  })

  it('должна отклонять слишком короткий номер телефона', () => {
    const result = orderSchema.safeParse({
      ...validOrderData,
      phone: '123'
    })
    expect(result.success).toBe(false)
  })

  it('должна отклонять несуществующий способ оплаты', () => {
    const result = orderSchema.safeParse({
      ...validOrderData,
      paymentMethod: 'crypto'
    })
    expect(result.success).toBe(false)
  })
})
