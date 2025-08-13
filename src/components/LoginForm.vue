<template>
  <div class="login-container">
    <div class="glass-effect card-shadow rounded-3xl p-8 sm:p-10 w-full max-w-md mx-4 animate-slide-up">
      <!-- Logo/Brand -->
      <div class="text-center mb-8">
        <div class="w-20 h-20 bg-gradient-to-br from-celestial-500 to-celestial-700 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
          <el-icon :size="32" class="text-white">
            <Lock />
          </el-icon>
        </div>
        <h1 class="text-3xl font-bold text-white mb-2">Bienvenido</h1>
        <p class="text-white/80 text-sm">Inicia sesión en tu cuenta</p>
      </div>

      <!-- Error Alert -->
      <div v-if="authStore.error" class="mb-6">
        <el-alert
          :title="authStore.error"
          type="error"
          show-icon
          :closable="true"
          @close="authStore.clearError"
          class="bg-red-50/90 backdrop-blur border-red-200"
        />
      </div>

      <!-- Login Form -->
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        @submit.prevent="handleLogin"
        class="space-y-6"
        label-position="top"
        hide-required-asterisk
      >
        <!-- Email Field -->
        <el-form-item prop="email" class="mb-6">
          <template #label>
            <span class="text-white/90 font-medium text-sm">Correo Electrónico</span>
          </template>
          <el-input
            v-model="loginForm.email"
            type="email"
            placeholder="admin@example.com"
            :prefix-icon="Message"
            size="large"
            class="login-input"
            clearable
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <!-- Password Field -->
        <el-form-item prop="password" class="mb-6">
          <template #label>
            <span class="text-white/90 font-medium text-sm">Contraseña</span>
          </template>
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="••••••••"
            :prefix-icon="Lock"
            size="large"
            class="login-input"
            show-password
            clearable
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <!-- Remember Me & Forgot Password -->
        <div class="flex items-center justify-between mb-6">
          <el-checkbox
            v-model="loginForm.rememberMe"
            class="text-white/90"
          >
            <span class="text-white/90 text-sm">Recordarme</span>
          </el-checkbox>
          <el-button
            link
            class="text-white/80 hover:text-white text-sm p-0"
            @click="showForgotPassword"
          >
            ¿Olvidaste tu contraseña?
          </el-button>
        </div>

        <!-- Login Button -->
        <el-form-item class="mb-0">
          <el-button
            type="primary"
            size="large"
            :loading="authStore.isLoading"
            @click="handleLogin"
            class="w-full h-12 bg-gradient-to-r from-celestial-500 to-celestial-600 hover:from-celestial-600 hover:to-celestial-700 border-0 shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <span v-if="!authStore.isLoading" class="font-medium">Iniciar Sesión</span>
            <span v-else class="font-medium">Iniciando sesión...</span>
          </el-button>
        </el-form-item>
      </el-form>

      <!-- Demo Credentials -->
      <div class="mt-8 p-4 bg-white/10 rounded-xl border border-white/20">
        <p class="text-white/80 text-xs text-center mb-2 font-medium">Credenciales de demostración:</p>
        <div class="text-white/70 text-xs text-center space-y-1">
          <p><strong>Email:</strong> admin@example.com</p>
          <p><strong>Password:</strong> password123</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Lock, Message } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import type { FormInstance, FormRules } from 'element-plus'
import type { LoginCredentials } from '@/types/auth'

const router = useRouter()
const authStore = useAuthStore()

const loginFormRef = ref<FormInstance>()

const loginForm = reactive<LoginCredentials>({
  email: '',
  password: '',
  rememberMe: false
})

const loginRules: FormRules = {
  email: [
    { required: true, message: 'El correo electrónico es requerido', trigger: 'blur' },
    { type: 'email', message: 'Formato de correo electrónico inválido', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'La contraseña es requerida', trigger: 'blur' },
    { min: 6, message: 'La contraseña debe tener al menos 6 caracteres', trigger: 'blur' }
  ]
}

async function handleLogin() {
  if (!loginFormRef.value) return

  try {
    const valid = await loginFormRef.value.validate()
    if (!valid) return

    await authStore.login(loginForm)
    
    ElMessage.success({
      message: '¡Inicio de sesión exitoso!',
      duration: 2000
    })
    
    await router.push('/dashboard')
  } catch (error) {
    console.error('Login error:', error)
  }
}

function showForgotPassword() {
  ElMessage.info({
    message: 'Funcionalidad de recuperación de contraseña no implementada en la demo',
    duration: 3000
  })
}
</script>

<style scoped>
.login-container {
  @apply min-h-screen flex items-center justify-center p-4;
  background: linear-gradient(135deg, #373f51 0%, #008dd5 50%, #373f51 100%);
}

:deep(.login-input .el-input__wrapper) {
  @apply bg-white/95 backdrop-blur border-white/30 shadow-sm;
  border-radius: 12px;
  padding: 12px 16px;
  transition: all 0.2s ease;
}

:deep(.login-input .el-input__wrapper:hover) {
  @apply bg-white border-white/50 shadow-md;
}

:deep(.login-input .el-input__wrapper.is-focus) {
  @apply bg-white border-celestial-400 shadow-lg;
  box-shadow: 0 0 0 3px rgba(0, 141, 213, 0.1);
}

:deep(.login-input .el-input__inner) {
  @apply text-gray-800 font-medium;
  font-size: 15px;
}

:deep(.login-input .el-input__prefix) {
  @apply text-gray-500;
}

:deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  @apply bg-celestial-600 border-celestial-600;
}

:deep(.el-checkbox__label) {
  @apply text-white/90;
}

:deep(.el-alert) {
  border-radius: 12px;
}

:deep(.el-form-item__label) {
  @apply pb-2;
}
</style>
