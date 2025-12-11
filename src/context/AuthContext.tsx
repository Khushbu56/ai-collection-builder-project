import { createContext, useContext, useState, ReactNode, useEffect } from 'react'

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse stored user:', error)
        localStorage.removeItem('user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Try to call the API
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      console.log('Login response status:', response.status)

      if (response.ok) {
        const data = await response.json()
        console.log('Login successful:', data)
        const userData: User = {
          id: data.id,
          email: data.email,
          name: data.name,
        }

        setUser(userData)
        localStorage.setItem('user', JSON.stringify(userData))
        return
      }

      // If API returns error, try local validation
      console.warn('API login failed, trying local validation')
    } catch (error) {
      console.warn('API call failed:', error)
    }

    // Fallback: Local validation for demo credentials
    const validCredentials: Record<string, { password: string; name: string }> = {
      'test@example.com': { password: 'password123', name: 'Molly' },
      'demo@example.com': { password: 'demo123', name: 'Demo User' },
      'user@example.com': { password: 'user123', name: 'User' },
    }

    if (validCredentials[email]?.password === password) {
      console.log('Local authentication successful:', email)
      const userData: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: validCredentials[email].name,
      }

      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      setIsLoading(false)
      throw new Error('Invalid email or password. Please try again.')
    }

    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
