import { z } from 'zod'

export const updateStatusSchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED']),
})

export type UpdateStatusForm = z.infer<typeof updateStatusSchema>
