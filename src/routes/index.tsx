import { Suspense, type ComponentType } from 'react'
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom'

import { ROUTES } from './constants'
import { StoreLayout } from '../layouts/StoreLayout'
import { AdminLayout } from '../layouts/AdminLayout'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { PageLoader } from '../components/PageLoader'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RouteErrorElement } from './RouteErrorElement'
import {
  HomePage,
  StoreProductsPage,
  ProductDetailsPage,
  CartPage,
  CheckoutPage,
  OrderSuccessPage,
  LoginPage,
  DashboardPage,
  AdminProductsPage,
  AdminCategoriesPage,
  OrdersPage,
} from './lazy-pages'

// =========================
// Suspense Wrapper
// =========================

function withSuspense(Component: ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  )
}

// =========================
// Public Routes
// =========================

const publicRoutes: RouteObject[] = [
  {
    path: ROUTES.home,
    element: <StoreLayout />,
    children: [
      {
        index: true,
        element: withSuspense(HomePage),
      },
      {
        path: ROUTES.products,
        element: withSuspense(StoreProductsPage),
      },
      {
        path: ROUTES.productDetails,
        element: withSuspense(ProductDetailsPage),
      },
      {
        path: ROUTES.categories,
        element: <Navigate to={ROUTES.products} replace />,
      },
      {
        path: ROUTES.cart,
        element: withSuspense(CartPage),
      },
      {
        path: ROUTES.checkout,
        element: withSuspense(CheckoutPage),
      },
      {
        path: ROUTES.orderSuccess,
        element: withSuspense(OrderSuccessPage),
      },
    ],
  },
]

// =========================
// Admin Routes
// =========================

const adminRoutes: RouteObject[] = [
  {
    path: ROUTES.admin.login,
    element: withSuspense(LoginPage),
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: withSuspense(DashboardPage),
      },
      {
        path: 'products',
        element: withSuspense(AdminProductsPage),
      },
      {
        path: 'categories',
        element: withSuspense(AdminCategoriesPage),
      },
      {
        path: 'orders',
        element: withSuspense(OrdersPage),
      },
    ],
  },
]

// =========================
// Root-level routes with error handling
// =========================

// The errorElement renders the 500 / Unexpected Application Error page for
// runtime errors thrown during route rendering, data loading, or actions.
const rootRoutes: RouteObject[] = [
  ...publicRoutes,
  ...adminRoutes,
  {
    path: '*',
    element: <NotFoundPage />,
  },
]

// Attach the errorElement to every top-level route so runtime errors
// anywhere in the tree render the shared ErrorPage (500).
const routesWithErrorElement: RouteObject[] = rootRoutes.map((route) => ({
  ...route,
  errorElement: <RouteErrorElement />,
}))

export const router = createBrowserRouter(routesWithErrorElement)
