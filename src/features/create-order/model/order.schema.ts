import { z } from 'zod'

export const orderSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Введите имя и фамилию (минимум 2 символа)'),
  phone: z
    .string()
    .trim()
    .regex(
      /^(\+7|8)[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/,
      'Введите корректный номер (например, +7 999 123-45-67)'
    ),
  email: z.string().trim().email('Введите корректный адрес электронной почты'),
  city: z.string().trim().min(2, 'Укажите город доставки'),
  address: z
    .string()
    .trim()
    .min(5, 'Укажите улицу, дом и квартиру (минимум 5 символов)'),
  paymentMethod: z.enum(['card', 'cash'], {
    message: 'Выберите способ оплаты'
  }),
  comment: z.string().trim().max(300, 'Максимум 300 символов').optional()
})

export type OrderFormValues = z.infer<typeof orderSchema>
