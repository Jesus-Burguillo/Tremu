export type LoginData = {
  email: string,
  password: string
}

export type RegisterData = {
  email: string,
  name: string,
  password: string,
  confirmPassword: string
}

export type MeResponse = {
  id: number,
  email: string,
  name: string
}