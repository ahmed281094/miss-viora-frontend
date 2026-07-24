import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from './api'
import { useAuthStore } from '../../../store/auth'
import { ROUTES } from '../../../routes/constants'
import type { LoginRequest } from './types'

export function useAdminLogin() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  return useMutation({
    mutationFn: (payload: LoginRequest) => loginAdmin(payload),
    onSuccess: (response) => {
      login(
        {
          id: response.data.admin.id,
          username: response.data.admin.username,
          email: response.data.admin.email,
        },
        response.data.token,
      )

      navigate(ROUTES.admin.dashboard, { replace: true })
    },
  })
}
