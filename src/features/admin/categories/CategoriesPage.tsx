import { useMemo, useState, type ChangeEvent } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Edit3, Trash2, UploadCloud, CornerUpLeft, CheckCircle2 } from 'lucide-react'
import { categorySchema, type CategoryFormValues } from './schema'
import { useCategories, useCreateCategory, useDeleteCategory, useUpdateCategory, useUploadCategoryImage } from './hooks'
import type { Category } from './types'
import { ConfirmationModal } from '../../../components/ConfirmationModal'
import { LoadingState } from '../../../shared/components/LoadingState'
import { ErrorState } from '../../../shared/components/ErrorState'
import { EmptyState } from '../../../shared/components/EmptyState'

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function statusClass(isActive: boolean) {
  return isActive
    ? 'bg-emerald-100 text-emerald-700'
    : 'bg-slate-100 text-slate-600'
}

type ModalMode = 'create' | 'edit'

 function CategoriesPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [mode, setMode] = useState<ModalMode>('create')
  const [activeCategory, setActiveCategory] = useState<Category | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [formImageUrl, setFormImageUrl] = useState<string>('')
  const [confirmationOpen, setConfirmationOpen] = useState(false)
  const [confirmationCategory, setConfirmationCategory] = useState<Category | null>(null)

  const categoriesQuery = useCategories()
  const createMutation = useCreateCategory()
  const updateMutation = useUpdateCategory()
  const deleteMutation = useDeleteCategory()
  const uploadMutation = useUploadCategoryImage()

  const categories = categoriesQuery.data?.data ?? []

  const defaultValues: CategoryFormValues = useMemo(
    () => ({
      name: '',
      image: '',
    }),
    [],
  )

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues,
  })

  const openCreateModal = () => {
    setMode('create')
    setActiveCategory(null)
    setFormImageUrl('')
    setImagePreview('')
    reset(defaultValues)
    setModalOpen(true)
  }

  const openEditModal = (category: Category) => {
    setMode('edit')
    setActiveCategory(category)
    setFormImageUrl(category.image)
    setImagePreview(category.image)
    reset({ name: category.name, image: category.image })
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setFormImageUrl('')
    setImagePreview('')
    setActiveCategory(null)
    reset(defaultValues)
  }

  const handleImageSelect = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    const formData = new FormData()
    formData.append('image', file)

    try {
      const uploadResponse = await uploadMutation.mutateAsync(formData)
      const imageUrl = uploadResponse.data.imageUrl
      setFormImageUrl(imageUrl)
      setValue('image', imageUrl)
      setImagePreview(imageUrl)
    } catch {
      // Upload failed — error is tracked by uploadMutation.isError.
      // Do not leave invalid image URLs in the form.
    }
  }

  const onSubmit = async (values: CategoryFormValues) => {
    const payload = {
      name: values.name,
      image: formImageUrl || values.image,
    }

    if (mode === 'create') {
      await createMutation.mutateAsync(payload)
    } else if (activeCategory) {
      await updateMutation.mutateAsync({ id: activeCategory.id, payload })
    }

    closeModal()
  }

  const handleDelete = async () => {
    if (!confirmationCategory) {
      return
    }

    await deleteMutation.mutateAsync(confirmationCategory.id)
    setConfirmationOpen(false)
    setConfirmationCategory(null)
  }

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Category management</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Categories</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Manage category inventory, images, and status for the storefront.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            <Plus className="h-4 w-4" />
            New category
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">All categories</h2>
            <p className="mt-1 text-sm text-slate-600">{categories.length} categories currently available.</p>
          </div>
          {categoriesQuery.isFetching ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-slate-500" />
              Refreshing...
            </div>
          ) : null}
        </div>

      {categoriesQuery.isLoading ? (
  <LoadingState />
) : categoriesQuery.isError ? (
  <ErrorState
    title="Unable to load categories"
    message={
      categoriesQuery.error instanceof Error
        ? categoriesQuery.error.message
        : 'Something went wrong.'
    }
  />
) : categories.length === 0 ? (
  <EmptyState
    title="No categories yet"
    description="Create your first category to get started."
  />
) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-4 font-semibold">Image</th>
                  <th className="px-4 py-4 font-semibold">Name</th>
                  <th className="px-4 py-4 font-semibold">Slug</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Created Date</th>
                  <th className="px-4 py-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                {categories.map((category) => (
                  <tr key={category.id} className="hover:bg-slate-50">
                    <td className="px-4 py-4">
                      <div className="h-16 w-16 overflow-hidden rounded-3xl bg-slate-100">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4 font-medium text-slate-900">{category.name}</td>
                    <td className="px-4 py-4 text-slate-600">{category.slug}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(category.isActive)}`}>
                        {category.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-slate-500">{formatDate(category.createdAt)}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(category)}
                          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          <Edit3 className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          type="button"
                    onClick={() => {
  setConfirmationCategory(category)
  setConfirmationOpen(true)
}}
                          className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 px-4 py-10">
          <div className="mx-auto w-full max-w-3xl max-h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                  {mode === 'create' ? 'New category' : activeCategory ? 'Edit category' : 'Delete category'}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                  {mode === 'create'
                    ? 'Create category'
                    : activeCategory
                    ? 'Update category'
                    : 'Confirm deletion'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <CornerUpLeft className="h-5 w-5" />
              </button>
            </div>

            {activeCategory && mode === 'create' ? null : null}

            {(mode === 'create' || (mode === 'edit' && activeCategory)) && (
              <form className="mt-6 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="name">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      {...register('name')}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                    />
                    {errors.name ? <p className="mt-2 text-sm text-rose-600">{errors.name.message}</p> : null}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="image">
                      Image
                    </label>
                    <input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none file:mr-4 file:rounded-full file:border-0 file:bg-slate-200 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                    />
                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                      <UploadCloud className="h-4 w-4" />
                      {uploadMutation.isPending ? 'Uploading image…' : 'Select a new image to upload first.'}
                    </div>
                    {uploadMutation.isError ? (
                      <p className="mt-2 text-sm text-rose-600">
                        {uploadMutation.error instanceof Error
                          ? uploadMutation.error.message
                          : 'Image upload failed.'}
                      </p>
                    ) : null}
                  </div>
                </div>

                {imagePreview ? (
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    <p className="mb-3 text-sm font-semibold text-slate-700">Preview</p>
                    <img src={imagePreview} alt="Category preview" className="h-52 w-full rounded-3xl object-cover" />
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={createMutation.isPending || updateMutation.isPending || uploadMutation.isPending}
                    className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {mode === 'create'
                      ? createMutation.isPending
                        ? 'Creating…'
                        : 'Create category'
                      : updateMutation.isPending
                      ? 'Saving…'
                      : 'Save changes'}
                  </button>
                </div>
              </form>
            )}

   

            {(createMutation.isSuccess || updateMutation.isSuccess) ? (
              <div className="mt-6 rounded-3xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  {createMutation.isSuccess ? 'Category created successfully.' : 'Category updated successfully.'}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
      <ConfirmationModal
  open={confirmationOpen}
  title="Delete Category"
  description={`Are you sure you want to delete "${confirmationCategory?.name}"?`}
  confirmLabel="Delete"
  cancelLabel="Cancel"
  isPending={deleteMutation.isPending}
  onClose={() => {
    setConfirmationOpen(false)
    setConfirmationCategory(null)
  }}
  onConfirm={handleDelete}
/>
    </div>
  )
}

export default CategoriesPage