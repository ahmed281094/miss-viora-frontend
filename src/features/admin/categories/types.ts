export type Category = {
  id: string
  name: string
  slug: string
  image: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type CategoriesResponse = {
  success: boolean
  message: string
  data: Category[]
}

export type CategoryResponse = {
  success: boolean
  message: string
  data: Category
}

export type UploadResponse = {
  success: boolean
  message: string
  data: {
    imageUrl: string
  }
}

export type CreateCategoryRequest = {
  name: string
  image: string
}

export type UpdateCategoryRequest = {
  name: string
  image?: string
}
