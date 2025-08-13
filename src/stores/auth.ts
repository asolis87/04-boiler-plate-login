import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { LoginCredentials, User, LoginResponse } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!user.value)
  const currentUser = computed(() => user.value)

  // Actions
  async function login(credentials: LoginCredentials): Promise<void> {
    try {
      isLoading.value = true
      error.value = null
      
      // Simulación de API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simulación de validación
      if (credentials.email === 'admin@example.com' && credentials.password === 'password123') {
        const mockResponse: LoginResponse = {
          user: {
            id: '1',
            email: credentials.email,
            name: 'Administrador',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
            role: 'admin'
          },
          token: 'mock-jwt-token',
          refreshToken: 'mock-refresh-token'
        }
        
        user.value = mockResponse.user
        
        // Guardar token en localStorage si remember me está activado
        if (credentials.rememberMe) {
          localStorage.setItem('token', mockResponse.token)
          localStorage.setItem('user', JSON.stringify(mockResponse.user))
        }
      } else {
        throw new Error('Credenciales inválidas. Intenta con admin@example.com / password123')
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error desconocido'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  function logout(): void {
    user.value = null
    error.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  function initializeAuth(): void {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    
    if (savedToken && savedUser) {
      try {
        user.value = JSON.parse(savedUser)
      } catch {
        // Si hay error al parsear, limpiar localStorage
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
  }

  function clearError(): void {
    error.value = null
  }

  return {
    // State
    user,
    isLoading,
    error,
    // Getters
    isAuthenticated,
    currentUser,
    // Actions
    login,
    logout,
    initializeAuth,
    clearError
  }
})
