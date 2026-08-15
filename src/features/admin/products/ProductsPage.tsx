import { useMemo, useState, type ChangeEvent } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Edit3, Trash2, Search, CheckCircle2, Eye, X } from 'lucide-react'
import { productSchema, type ProductFormValues } from './schema'
import { useProducts, useDeleteProduct, useCreateProduct, useUpdateProduct, useUploadProductImage } from './hooks'
import { useCategories } from '../categories/hooks'
import type { Product } from './types'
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

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)
}

function statusBadge(isActive: boolean) {
  return isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
}

function featuredBadge(isFeatured: boolean) {
  return isFeatured ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
}

type ModalMode = 'create' | 'edit'

 function ProductsPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [mode, setMode] = useState<ModalMode>('create')
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [confirmationOpen, setConfirmationOpen] = useState(false)
  const [confirmationProduct, setConfirmationProduct] = useState<Product | null>(null)

  const productsQuery = useProducts({ page, limit: 10, search })
  const categoriesQuery = useCategories()
  const createMutation = useCreateProduct()
  const updateMutation = useUpdateProduct()
  const deleteMutation = useDeleteProduct()
  const uploadMutation = useUploadProductImage()

  const products = productsQuery.data?.data.products ?? []
  const categories = categoriesQuery.data?.data ?? []
  const pagination = productsQuery.data?.data.pagination
  const totalPages = pagination?.pages ?? 1

  const defaultValues: ProductFormValues = useMemo(
    () => ({
      title: '',
      description: '',
      price: 0,
      discountPrice: 0,
      stock: 0,
      categoryId: '',
      sizes: '',
      colors: '',
      isFeatured: false,
      isActive: true,
      displayOrder: 0,
      images: [],
    }),
    [],
  )

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues,
  })

  

  const openCreateModal = () => {
    setMode('create')
    setActiveProduct(null)
    setUploadedImages([])
    setImagePreviews([])
    reset(defaultValues)
    setModalOpen(true)
  }

  const openEditModal = async (product: Product) => {
    setMode('edit')
    setActiveProduct(product)
    setUploadedImages(product.images)
    setImagePreviews(product.images)
    reset({
      title: product.title,
      description: product.description,
      price: product.price,
      discountPrice: product.discountPrice,
      stock: product.stock,
      categoryId: product.categoryId,
      sizes: product.sizes.join(', '),
      colors: product.colors.join(', '),
      isFeatured: product.isFeatured,
      isActive: product.isActive,
      displayOrder: product.displayOrder,
      images: product.images,
    })
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setActiveProduct(null)
    setUploadedImages([])
    setImagePreviews([])
    reset(defaultValues)
  }

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value)
    setPage(1)
  }

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files?.length) {
      return
    }

    const uploaded: string[] = []
    const previews: string[] = []

    try {
      for (const file of Array.from(files)) {
        const formData = new FormData()
        formData.append('image', file)
        const response = await uploadMutation.mutateAsync(formData)
        uploaded.push(response.data.imageUrl)
        previews.push(response.data.imageUrl)
      }

      const nextImages = [...uploadedImages, ...uploaded]
      setUploadedImages(nextImages)
      setImagePreviews((current) => [...current, ...previews])
      setValue('images', nextImages)
    } catch {
      // Upload failed — error is tracked by uploadMutation.isError.
      // Do not add invalid image URLs to the form.
    }
  }

  const handleRemoveImage = (index: number) => {
    const nextUploaded = uploadedImages.filter((_, i) => i !== index)
    const nextPreviews = imagePreviews.filter((_, i) => i !== index)
    setUploadedImages(nextUploaded)
    setImagePreviews(nextPreviews)
    setValue('images', nextUploaded)
  }

  const onSubmit = async (values: ProductFormValues) => {
    const payload = {
      ...values,
      sizes: values.sizes ? values.sizes.split(',').map((item) => item.trim()).filter(Boolean) : [],
      colors: values.colors ? values.colors.split(',').map((item) => item.trim()).filter(Boolean) : [],
      images: uploadedImages,
    }

    if (mode === 'create') {
      await createMutation.mutateAsync(payload)
    } else if (activeProduct) {
      await updateMutation.mutateAsync({ id: activeProduct.id, payload })
    }

    closeModal()
  }

  const handleDelete = async () => {
    if (!confirmationProduct) {
      return
    }
    await deleteMutation.mutateAsync(confirmationProduct.id)
    setConfirmationOpen(false)
    setConfirmationProduct(null)
  }

  const canSubmit = uploadedImages.length > 0 && !uploadMutation.isPending

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Product management</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Products</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Manage product catalog, pricing, inventory, and storefront presentation.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            <Plus className="h-4 w-4" />
            New product
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Product catalog</h2>
            <p className="mt-1 text-sm text-slate-600">Browse and manage your products with search and pagination.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative block">
              <span className="sr-only">Search</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={handleSearchChange}
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200 sm:w-72"
                placeholder="Search products"
              />
            </label>
          </div>
        </div>
{productsQuery.isLoading ? (
  <LoadingState text="Loading products..." />
) : productsQuery.isError ? (
  <ErrorState
    title="Unable to load products"
    message={
      productsQuery.error instanceof Error
        ? productsQuery.error.message
        : 'Something went wrong.'
    }
  />
) : products.length === 0 ? (
  <EmptyState
    title="No products yet"
    description="Create your first product to get started."
  />
) : (
  <div className="overflow-x-auto">
    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
      <thead className="bg-slate-50 text-slate-700">
        <tr>
          <th className="px-4 py-4 font-semibold">Image</th>
          <th className="px-4 py-4 font-semibold">Title</th>
          <th className="px-4 py-4 font-semibold">Category</th>
          <th className="px-4 py-4 font-semibold">Price</th>
          <th className="px-4 py-4 font-semibold">Discount</th>
          <th className="px-4 py-4 font-semibold">Stock</th>
          <th className="px-4 py-4 font-semibold">Featured</th>
          <th className="px-4 py-4 font-semibold">Active</th>
          <th className="px-4 py-4 font-semibold">Created Date</th>
          <th className="px-4 py-4 font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
        {products.map((product) => (
          <tr key={product.id} className="hover:bg-slate-50">
            <td className="px-4 py-4">
              <div className="h-16 w-16 overflow-hidden rounded-3xl bg-slate-100">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </td>

            <td className="px-4 py-4 font-medium text-slate-900">
              {product.title}
            </td>

            <td className="px-4 py-4 text-slate-600">
              {product.category?.name ?? 'N/A'}
            </td>

            <td className="px-4 py-4 text-slate-900">
              {formatCurrency(product.price)}
            </td>

            <td className="px-4 py-4 text-slate-900">
              {formatCurrency(product.discountPrice)}
            </td>

            <td className="px-4 py-4 text-slate-900">
              {product.stock}
            </td>

            <td className="px-4 py-4">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${featuredBadge(
                  product.isFeatured,
                )}`}
              >
                {product.isFeatured ? 'Yes' : 'No'}
              </span>
            </td>

            <td className="px-4 py-4">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(
                  product.isActive,
                )}`}
              >
                {product.isActive ? 'Active' : 'Inactive'}
              </span>
            </td>

            <td className="px-4 py-4 text-slate-500">
              {formatDate(product.createdAt)}
            </td>

            <td className="px-4 py-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(product)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  <Edit3 className="h-4 w-4" />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setConfirmationProduct(product)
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

        {pagination ? (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Page {pagination.page} of {pagination.pages} — {pagination.total} products.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                className="rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {modalOpen ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 px-4 py-10">
          <div className="mx-auto w-full max-w-4xl max-h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                  {mode === 'create' ? 'New product' : 'Edit product'}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                  {mode === 'create' ? 'Create product' : 'Update product'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <Eye className="h-5 w-5" />
              </button>
            </div>

            {(mode === 'create' || (mode === 'edit' && activeProduct)) && (
              <form className="mt-6 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-slate-700" htmlFor="title">
                      Title
                    </label>
                    <input
                      id="title"
                      type="text"
                      {...register('title')}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                    />
                    {errors.title ? <p className="text-sm text-rose-600">{errors.title.message}</p> : null}

                    <label className="block text-sm font-medium text-slate-700" htmlFor="description">
                      Description
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      {...register('description')}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                    />
                    {errors.description ? <p className="text-sm text-rose-600">{errors.description.message}</p> : null}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-slate-700" htmlFor="price">
                          Price
                        </label>
                        <input
                          id="price"
                          type="number"
                          step="0.01"
                          {...register('price', { valueAsNumber: true })}
                          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                        {errors.price ? <p className="text-sm text-rose-600">{errors.price.message}</p> : null}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700" htmlFor="discountPrice">
                          Discount Price
                        </label>
                        <input
                          id="discountPrice"
                          type="number"
                          step="0.01"
                          {...register('discountPrice', { valueAsNumber: true })}
                          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                        {errors.discountPrice ? <p className="text-sm text-rose-600">{errors.discountPrice.message}</p> : null}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-slate-700" htmlFor="stock">
                          Stock
                        </label>
                        <input
                          id="stock"
                          type="number"
                          {...register('stock', { valueAsNumber: true })}
                          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                        {errors.stock ? <p className="text-sm text-rose-600">{errors.stock.message}</p> : null}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700" htmlFor="displayOrder">
                          Display Order
                        </label>
                        <input
                          id="displayOrder"
                          type="number"
                          {...register('displayOrder', { valueAsNumber: true })}
                          className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                        />
                        {errors.displayOrder ? <p className="text-sm text-rose-600">{errors.displayOrder.message}</p> : null}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-slate-700" htmlFor="categoryId">
                      Category
                    </label>
                    <select
                      id="categoryId"
                      {...register('categoryId')}
                      disabled={categoriesQuery.isLoading || categories.length === 0}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {categoriesQuery.isLoading ? (
                        <option value="" disabled>
                          Loading categories...
                        </option>
                      ) : categories.length === 0 ? (
                        <option value="" disabled>
                          No categories available
                        </option>
                      ) : (
                        <>
                          <option value="">Select a category</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </>
                      )}
                    </select>
                    {errors.categoryId ? <p className="text-sm text-rose-600">{errors.categoryId.message}</p> : null}

                    <label className="block text-sm font-medium text-slate-700" htmlFor="sizes">
                      Sizes (comma separated)
                    </label>
                    <input
                      id="sizes"
                      type="text"
                      {...register('sizes')}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                    />

                    <label className="block text-sm font-medium text-slate-700" htmlFor="colors">
                      Colors (comma separated)
                    </label>
                    <input
                      id="colors"
                      type="text"
                      {...register('colors')}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900">
                        <input type="checkbox" {...register('isFeatured')} className="h-4 w-4 rounded border-slate-300 text-slate-900" />
                        Featured
                      </label>
                      <label className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900">
                        <input type="checkbox" {...register('isActive')} className="h-4 w-4 rounded border-slate-300 text-slate-900" />
                        Active
                      </label>
                    </div>

                    <label className="block text-sm font-medium text-slate-700" htmlFor="images">
                      Product Images
                    </label>
                    <input
                      id="images"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none file:mr-4 file:rounded-full file:border-0 file:bg-slate-200 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
                    />
                    {uploadMutation.isPending ? <p className="mt-2 text-sm text-slate-600">Uploading images...</p> : null}
                    {uploadMutation.isError ? (
                      <p className="mt-2 text-sm text-rose-600">
                        {uploadMutation.error instanceof Error
                          ? uploadMutation.error.message
                          : 'Image upload failed.'}
                      </p>
                    ) : null}

                    {imagePreviews.length > 0 ? (
                      <div className="grid gap-3 sm:grid-cols-3">
                        {imagePreviews.map((src, index) => (
                          <div key={index} className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
                            <img src={src} alt={`preview-${index}`} className="h-24 w-full object-cover" />
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(index)}
                              className="absolute top-1 right-1 rounded-full bg-slate-800/70 p-1 text-white hover:bg-slate-900/70"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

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
                    disabled={
                      createMutation.isPending || updateMutation.isPending || uploadMutation.isPending || !canSubmit
                    }
                    className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {mode === 'create'
                      ? createMutation.isPending
                        ? 'Creating…'
                        : 'Create product'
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
                  {createMutation.isSuccess ? 'Product created successfully.' : 'Product updated successfully.'}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <ConfirmationModal
        open={confirmationOpen}
        title="Delete product"
        description={
          confirmationProduct
            ? `Delete "${confirmationProduct.title}" permanently? This action cannot be undone.`
            : 'Are you sure you want to delete this product?'
        }
        confirmLabel="Delete product"
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
        onClose={() => {
          setConfirmationOpen(false)
          setConfirmationProduct(null)
        }}
      />
    </div>
  )
}

export default ProductsPage
