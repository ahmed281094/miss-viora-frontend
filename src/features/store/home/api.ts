import api from '../../../lib/axios'
import type { CategoriesResponse } from '../products/types'

export async function getCategories(): Promise<CategoriesResponse> {
  const response = await api.get<CategoriesResponse>('/categories')
  return response.data
}
