import type { TCartProduct } from '@/features/cart'
import { API_BASE_URL } from '@/shared/api/base'
import { useMutation } from '@tanstack/react-query'
import z from 'zod'
import type { OrderFormValues } from '../model/order.schema'

export type CreateOrderPayload = OrderFormValues & {
  items: Array<{
    id: TCartProduct['id']
    title: string
    price: number
    quantity: number
  }>
  totalAmount: number
  createdAt: string
}

const OrderResponseSchema = z.object({
  id: z.union([z.string(), z.number().transform(val => String(val))]),
  fullName: z.string(),
  totalAmount: z.number()
})

async function postOrder(payload: CreateOrderPayload) {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  if (!response.ok) {
    throw new Error(`Ошибка сервера при оформлении заказа: ${response.status}`)
  }

  const result: unknown = await response.json()
  return OrderResponseSchema.parse(result)
}

export function useCreateOrder() {
  return useMutation({
    mutationFn: postOrder
  })
}
