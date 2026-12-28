import { orderSchema } from '@/features/create-order/model/order.schema'
import { db } from '@/shared/db'
import { orderItems, orders } from '@/shared/db/schema'
import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'

const CreateOrderRequestSchema = orderSchema.extend({
  items: z
    .array(
      z.object({
        id: z.union([z.string(), z.number()]).transform(val => Number(val)),
        title: z.string(),
        price: z.number(),
        quantity: z.number().int().positive()
      })
    )
    .min(1, 'Корзина не может быть пустой'),
  totalAmount: z.number().positive()
})

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json()
    const parsed = CreateOrderRequestSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Ошибка валидации заказа', errors: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const { items, ...orderData } = parsed.data

    const createdOrder = await db.transaction(async tx => {
      const [newOrder] = await tx
        .insert(orders)
        .values({
          fullName: orderData.fullName,
          phone: orderData.phone,
          email: orderData.email,
          city: orderData.city,
          address: orderData.address,
          paymentMethod: orderData.paymentMethod,
          comment: orderData.comment || null,
          totalAmount: orderData.totalAmount
        })
        .returning()

      await tx.insert(orderItems).values(
        items.map(item => ({
          orderId: newOrder.id,
          productId: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity
        }))
      )

      return newOrder
    })

    return NextResponse.json(createdOrder, { status: 201 })
  } catch (error) {
    console.error('Ошибка при создании заказа:', error)
    return NextResponse.json(
      { message: 'Не удалось сохранить заказ в базу данных' },
      { status: 500 }
    )
  }
}
