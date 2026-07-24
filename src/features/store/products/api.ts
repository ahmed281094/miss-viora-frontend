import api from '../../../lib/axios'
import type { ProductQueryParams, ProductResponse, ProductsResponse } from './types'

export async function getProducts(params?: ProductQueryParams): Promise<ProductsResponse> {
  const response = await api.get<ProductsResponse>('/products', { params })
  return response.data
}

export async function getProductById(id: string): Promise<ProductResponse> {
  const response = await api.get<ProductResponse>(`/products/${id}`)
  return response.data
}
