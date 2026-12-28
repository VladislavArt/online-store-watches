import { db } from '@/shared/db'
import { products } from '@/shared/db/schema'
import { eq } from 'drizzle-orm'
import { NextResponse, type NextRequest } from 'next/server'

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params
    const productId = Number(id)

    if (Number.isNaN(productId)) {
      return NextResponse.json(
        { message: 'Некорректный ID товара' },
        { status: 400 }
      )
    }

    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.id, productId))
      .limit(1)

    if (!product) {
      return NextResponse.json({ message: 'Товар не найден' }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error('Ошибка при получении товара по ID:', error)
    return NextResponse.json(
      { message: 'Ошибка сервера при загрузке товара' },
      { status: 500 }
    )
  }
}
