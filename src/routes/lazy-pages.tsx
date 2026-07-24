import { lazy } from 'react'

// =========================
// Store Pages (Lazy)
// =========================

export const HomePage = lazy(() => import('../features/store/home/HomePage'))
export const StoreProductsPage = lazy(() => import('../features/store/products/ProductsPage'))
export const ProductDetailsPage = lazy(() => import('../features/store/product-details/ProductDetailsPage'))
export const CartPage = lazy(() => import('../features/store/cart/CartPage'))
export const CheckoutPage = lazy(() => import('../features/store/checkout/CheckoutPage'))
export const OrderSuccessPage = lazy(() => import('../features/store/checkout/OrderSuccessPage'))

// =========================
// Admin Pages (Lazy)
// =========================

export const LoginPage = lazy(() => import('../features/admin/auth/LoginPage'))
export const DashboardPage = lazy(() => import('../features/admin/dashboard/DashboardPage'))
export const AdminProductsPage = lazy(() => import('../features/admin/products/ProductsPage'))
export const AdminCategoriesPage = lazy(() => import('../features/admin/categories/CategoriesPage'))
export const OrdersPage = lazy(() => import('../features/admin/orders/OrdersPage'))
