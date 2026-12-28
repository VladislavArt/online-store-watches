import { db } from '@/shared/db'
import { brands } from '@/shared/db/schema'
import { asc } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const result = await db.select().from(brands).orderBy(asc(brands.id))

    return NextResponse.json(result)
  } catch (error) {
    console.error('Ошибка при получении списка брендов:', error)
    return NextResponse.json(
      { message: 'Не удалось загрузить бренды' },
      { status: 500 }
    )
  }
}
