import { API_BASE_URL } from '@/shared/api/base'
import {
  ProductSchema,
  type TProduct,
  type TProductId
} from '@/shared/types/product.types'
import z from 'zod'

export async function fetchProductById(id: TProductId): Promise<TProduct> {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`)

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.status}`)
    }

    const result = await response.json()
    return ProductSchema.parse(result)
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('КРИТИЧЕСКАЯ ОШИБКА ВАЛИДАЦИИ ПРОДУКТА:', error)
    } else {
      console.error('Ошибка при получении продукта с сервера:', error)
    }
    throw error
  }
}
