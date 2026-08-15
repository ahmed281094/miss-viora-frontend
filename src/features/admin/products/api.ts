import api from '../../../lib/axios'
import type {
  CreateProductRequest,
  ProductResponse,
  ProductsResponse,
  UpdateProductRequest,
  UploadResponse,
  ProductQueryParams,
} from './types'

export async function getProducts(params?: ProductQueryParams): Promise<ProductsResponse> {
  const response = await api.get<ProductsResponse>('/products', {
    params,
  })
  return response.data
}

export async function getProductById(id: string): Promise<ProductResponse> {
  const response = await api.get<ProductResponse>(`/products/${id}`)
  return response.data
}

export async function createProduct(payload: CreateProductRequest): Promise<ProductResponse> {
  const response = await api.post<ProductResponse>('/products', payload)
  return response.data
}

export async function updateProduct(id: string, payload: UpdateProductRequest): Promise<ProductResponse> {
  const response = await api.patch<ProductResponse>(`/products/${id}`, payload)
  return response.data
}

export async function deleteProduct(id: string): Promise<ProductResponse> {
  const response = await api.delete<ProductResponse>(`/products/${id}`)
  return response.data
}

export async function uploadProductImage(formData: FormData): Promise<UploadResponse> {
  const response = await api.post<UploadResponse>('/upload/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}
