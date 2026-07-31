import { createContext, useState, useContext, useEffect } from "react"
import type { ReactNode } from "react"
import { getMe } from "@/api/auth"

type User = {
  id: number
  name: string
  email: string
}

type AuthContextType = {
  user: User | null
  setUser: (user: User | null) => void
  isLoading: boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      setIsLoading(false)
      return
    }

    const restoreSession = async () => {
      const { data, error } = await getMe()

      if (error || !data) {
        localStorage.removeItem("token")
        setUser(null)
      } else {
        setUser(data)
      }

      setIsLoading(false)
    }

    restoreSession()
  }, [])

  const logout = () => {
    localStorage.removeItem("token")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, setUser, isLoading, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}