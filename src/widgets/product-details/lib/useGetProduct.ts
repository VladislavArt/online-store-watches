import { fetchProductById } from '@/entities/products'
import type { TProductId } from '@/shared/types/product.types'
import { useSuspenseQuery } from '@tanstack/react-query'

export function useGetProduct(id: TProductId) {
  return useSuspenseQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id)
  })
}
