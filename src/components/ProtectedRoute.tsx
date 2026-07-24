import { Navigate, Outlet } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuthStore } from '../store/auth'
import { ROUTES } from '../routes/constants'

type ProtectedRouteProps = {
  children?: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = useAuthStore((state) => state.token)
  const isAuthenticated = Boolean(token)

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.admin.login} replace />
  }

  return children ? <>{children}</> : <Outlet />
}
