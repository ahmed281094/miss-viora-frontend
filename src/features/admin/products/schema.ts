import { z } from 'zod'

export const productSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.number().min(0, 'Price must be a valid number'),
  discountPrice: z.number().min(0, 'Discount price must be valid'),
  stock: z.number().min(0, 'Stock must be valid'),
  categoryId: z.string().min(1, 'Category is required'),
  sizes: z.string().optional(),
  colors: z.string().optional(),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
  displayOrder: z.number().min(0, 'Display order must be valid'),
  images: z.array(z.string().url('Upload at least one image')).min(1, 'Upload at least one image'),
})

export type ProductFormValues = z.infer<typeof productSchema>
