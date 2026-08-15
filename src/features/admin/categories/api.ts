import api from '../../../lib/axios'
import type {
  CategoriesResponse,
  CategoryResponse,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  UploadResponse,
} from './types'

export async function getCategories(): Promise<CategoriesResponse> {
  const response = await api.get<CategoriesResponse>('/categories')
  return response.data
}

export async function createCategory(payload: CreateCategoryRequest): Promise<CategoryResponse> {
  const response = await api.post<CategoryResponse>('/categories', payload)
  return response.data
}

export async function updateCategory(
  id: string,
  payload: UpdateCategoryRequest,
): Promise<CategoryResponse> {
  const response = await api.patch<CategoryResponse>(`/categories/${id}`, payload)
  return response.data
}

export async function deleteCategory(id: string): Promise<CategoryResponse> {
  const response = await api.delete<CategoryResponse>(`/categories/${id}`)
  return response.data
}

export async function uploadCategoryImage(formData: FormData): Promise<UploadResponse> {
  const response = await api.post<UploadResponse>('/upload/categories', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}
