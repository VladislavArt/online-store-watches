import { describe, expect, it } from 'vitest'
import { orderSchema } from './order.schema'

const validOrderData = {
  fullName: 'Mike Ohearn',
  phone: '+1 (555) 123-4567',
  email: 'mike@example.com',
  city: 'California',
  address: '123 Madison Ave, Apt 4B',
  paymentMethod: 'card' as const,
  comment: 'Call an hour before delivery'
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
