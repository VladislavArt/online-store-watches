import { db } from '@/shared/db'
import { products } from '@/shared/db/schema'
import { getRawParams } from '@/shared/lib/helpers/getRawParams'
import { ProductQuerySchema } from '@/shared/types/product.types'
import { and, eq, gte, inArray, lte, type SQL } from 'drizzle-orm'
import { NextResponse, type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const rawParams = getRawParams(request.nextUrl.searchParams)
    const filters = ProductQuerySchema.parse(rawParams)

    const conditions: SQL[] = []

    if (filters.brandId && filters.brandId.length > 0) {
      const brandIds = filters.brandId
        .map(Number)
        .filter(id => !Number.isNaN(id))
      if (brandIds.length > 0) {
        conditions.push(inArray(products.brandId, brandIds))
      }
    }

    if (filters.color && filters.color.length > 0) {
      conditions.push(
        inArray(
          products.color,
          filters.color as Array<(typeof products.color.enumValues)[number]>
        )
      )
    }

    if (filters.caseShape && filters.caseShape.length > 0) {
      conditions.push(
        inArray(
          products.caseShape,
          filters.caseShape as Array<
            (typeof products.caseShape.enumValues)[number]
          >
        )
      )
    }

    if (filters.price_gte !== undefined) {
      conditions.push(gte(products.price, filters.price_gte))
    }

    if (filters.price_lte !== undefined) {
      conditions.push(lte(products.price, filters.price_lte))
    }

    if (filters.waterResistance !== undefined) {
      conditions.push(eq(products.waterResistance, filters.waterResistance))
    }

    const result = await db
      .select()
      .from(products)
      .where(conditions.length > 0 ? and(...conditions) : undefined)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Ошибка при получении списка товаров:', error)
    return NextResponse.json(
      { message: 'Не удалось загрузить список товаров' },
      { status: 500 }
    )
  }
}
