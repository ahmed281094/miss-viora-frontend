import { z } from 'zod'

export const checkoutSchema = z.object({
  customerName: z.string().min(1, 'Customer name is required'),
  phone: z.string().min(1, 'Phone is required'),
  city: z.string().min(1, 'City is required'),
  address: z.string().min(1, 'Address is required'),
  notes: z.string().optional(),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>
