export const ROUTES = {
  home: '/',
  products: '/products',
  productDetails: '/products/:id',
  categories: '/categories',
  cart: '/cart',
  checkout: '/checkout',
  orderSuccess: '/order-success',
  admin: {
    login: '/admin/login',
    dashboard: '/admin/dashboard',
    products: '/admin/products',
    categories: '/admin/categories',
    orders: '/admin/orders',
  },
} as const
