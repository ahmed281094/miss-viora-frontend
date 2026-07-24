import React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { updateStatusSchema, type UpdateStatusForm } from '../schema'
import { useUpdateOrderStatus } from '../hooks'
import type { AxiosError } from 'axios'

type Props = {
  orderId?: string | null
  open: boolean
  onClose: () => void
}

export const UpdateStatusModal: React.FC<Props> = ({ orderId, open, onClose }) => {
  const { register, handleSubmit } = useForm<UpdateStatusForm>({
    resolver: zodResolver(updateStatusSchema),
    defaultValues: { status: 'PENDING' },
  })

  const mutation = useUpdateOrderStatus()

  const onSubmit = async (data: UpdateStatusForm) => {
    if (!orderId) return
    try {
      await mutation.mutateAsync({ id: orderId, status: data.status })
      alert('Status updated')
      onClose()
    } catch (err) {
      const message =
        (err as AxiosError<{ message?: string }>)?.response?.data?.message ??
        'Failed to update status'
      alert(message)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <form onSubmit={handleSubmit(onSubmit)} className="relative w-full max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto bg-white rounded shadow-lg p-6 z-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Update Order Status</h3>
          <button type="button" className="text-gray-500" onClick={onClose}>Close</button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select {...register('status')} className="w-full border rounded p-2">
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={mutation.isPending}>
              {mutation.isPending ? 'Updating...' : 'Update'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default UpdateStatusModal
