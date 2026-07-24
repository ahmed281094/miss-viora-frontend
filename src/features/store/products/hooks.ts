import { useQuery } from '@tanstack/react-query'
import { getProductById, getProducts } from './api'
import type { ProductQueryParams } from './types'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (params?: ProductQueryParams) => [...productKeys.lists(), params ?? {}] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
}

export function useProducts(params?: ProductQueryParams) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => getProducts(params),
    staleTime: 60_000,
  })
}

export function useProduct(id?: string) {
  return useQuery({
    queryKey: productKeys.detail(id ?? 'unknown'),
    queryFn: () => getProductById(id ?? ''),
    enabled: Boolean(id),
    staleTime: 60_000,
  })
}
