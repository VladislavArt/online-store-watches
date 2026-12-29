import { z } from 'zod'

export const orderSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Enter your full name (minimum 2 characters)'),
  phone: z
    .string()
    .trim()
    .regex(
      /^\+?[1-9][\d\s()-]{6,18}\d$/,
      'Enter a valid phone number (e.g., +1 (555) 123-4567)'
    ),
  email: z.string().trim().email('Enter a valid email address'),
  city: z.string().trim().min(2, 'Enter your delivery city'),
  address: z
    .string()
    .trim()
    .min(5, 'Enter street, building, and apartment (minimum 5 characters)'),
  paymentMethod: z.enum(['card', 'cash'], {
    message: 'Select a payment method'
  }),
  comment: z.string().trim().max(300, 'Maximum 300 characters').optional()
})

export type OrderFormValues = z.infer<typeof orderSchema>
