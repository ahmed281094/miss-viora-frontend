export type AdminUser = {
  id: string
  username: string
  email: string
}

export type Admin = AdminUser

export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  success: boolean
  message: string
  data: {
    token: string
    admin: AdminUser
  }
}
