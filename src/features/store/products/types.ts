export interface Category {
  id: string
  name: string
  slug: string
  image?: string | null
  isActive?: boolean
}

export interface Product {
  id: string
  title: string
  slug?: string
  description?: string | null
  price: number
  discountPrice?: number | null
  stock: number
  images: string[]
  sizes: string[]
  colors: string[]
  isActive?: boolean
  isFeatured?: boolean
  displayOrder?: number
  categoryId?: string
  category?: Category | null
  createdAt?: string
  updatedAt?: string
}

export interface Pagination {
  page: number
  limit: number
  total: number
  pages: number
}

export interface ProductsResponse {
  success: boolean
  message: string
  data: {
    products: Product[]
    pagination: Pagination
  }
}

export interface ProductResponse {
  success: boolean
  message: string
  data: Product
}

export interface CategoriesResponse {
  success: boolean
  message: string
  data: Category[]
}

export interface ProductQueryParams {
  page?: number
  limit?: number
  search?: string
  category?: string
  featured?: boolean
  active?: boolean
  sortBy?: 'title' | 'price' | 'createdAt' | 'displayOrder' | 'stock'
  sortOrder?: 'asc' | 'desc'
}
