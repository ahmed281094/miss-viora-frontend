export type Category = {
  id: string
  name: string
  slug: string
  image: string
}

export type Product = {
  id: string
  title: string
  slug: string
  description: string
  price: number
  discountPrice: number
  stock: number
  images: string[]
  sizes: string[]
  colors: string[]
  isActive: boolean
  isFeatured: boolean
  displayOrder: number
  categoryId: string
  category: Category
  createdAt: string
  updatedAt: string
}

export type Pagination = {
  page: number
  limit: number
  total: number
  pages: number
}

export type ProductsResponse = {
  success: boolean
  message: string
  data: {
    products: Product[]
    pagination: Pagination
  }
}

export type ProductResponse = {
  success: boolean
  message: string
  data: Product
}

export type UploadResponse = {
  success: boolean
  message: string
  data: {
    imageUrl: string
  }
}

export type ProductQueryParams = {
  page?: number
  limit?: number
  search?: string
  category?: string
  featured?: boolean
  active?: boolean
}

export type CreateProductRequest = {
  title: string
  description: string
  price: number
  discountPrice: number
  stock: number
  images: string[]
  sizes: string[]
  colors: string[]
  isActive: boolean
  isFeatured: boolean
  displayOrder: number
  categoryId: string
}

export type UpdateProductRequest = Partial<CreateProductRequest>
