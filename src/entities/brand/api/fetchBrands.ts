import { API_BASE_URL } from '@/shared/api/base'
import { BrandSchema, type TBrand } from '@/shared/types/brand.types'

export async function fetchBrands(): Promise<TBrand[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/brands`)
    const result = await response.json()
    return BrandSchema.array().parse(result)
  } catch (error) {
    if (typeof window === 'undefined') {
      return []
    }
    throw error
  }
}
