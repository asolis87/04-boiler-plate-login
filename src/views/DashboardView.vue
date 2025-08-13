<template>
  <div class="dashboard-view min-h-screen bg-gradient-to-br from-dogwood-100 to-dogwood-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo and Title -->
          <div class="flex items-center space-x-4">
            <div class="w-10 h-10 bg-gradient-to-br from-celestial-500 to-celestial-700 rounded-lg flex items-center justify-center">
              <el-icon :size="20" class="text-white">
                <House />
              </el-icon>
            </div>
            <h1 class="text-xl font-semibold text-gray-900">Dashboard</h1>
          </div>

          <!-- User Menu -->
          <div class="flex items-center space-x-4">
            <div class="text-sm text-gray-600">
              Bienvenido, <span class="font-medium text-gray-900">{{ authStore.currentUser?.name }}</span>
            </div>
            <el-dropdown @command="handleCommand">
              <div class="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors">
                <el-avatar
                  :size="32"
                  :src="authStore.currentUser?.avatar"
                  :alt="authStore.currentUser?.name"
                  class="border-2 border-celestial-200"
                />
                <el-icon class="text-gray-500">
                  <ArrowDown />
                </el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <el-icon><User /></el-icon>
                    Perfil
                  </el-dropdown-item>
                  <el-dropdown-item command="settings">
                    <el-icon><Setting /></el-icon>
                    Configuración
                  </el-dropdown-item>
                  <el-dropdown-item divided command="logout">
                    <el-icon><SwitchButton /></el-icon>
                    Cerrar Sesión
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Welcome Section -->
      <div class="mb-8">
        <div class="bg-gradient-to-r from-charcoal-500 to-celestial-600 rounded-2xl p-8 text-white">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-3xl font-bold mb-2">¡Bienvenido de vuelta!</h2>
              <p class="text-dogwood-100">Has iniciado sesión exitosamente en el sistema.</p>
            </div>
            <div class="hidden md:block">
              <el-icon :size="64" class="text-dogwood-200">
                <Trophy />
              </el-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div
          v-for="stat in stats"
          :key="stat.title"
          class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">{{ stat.title }}</p>
              <p class="text-2xl font-semibold text-gray-900 mt-1">{{ stat.value }}</p>
            </div>
            <div :class="stat.iconBg" class="rounded-lg p-3">
              <el-icon :size="24" :class="stat.iconColor">
                <component :is="stat.icon" />
              </el-icon>
            </div>
          </div>
          <div class="mt-4 flex items-center">
            <span :class="stat.changeColor" class="text-sm font-medium">
              {{ stat.change }}
            </span>
            <span class="text-gray-500 text-sm ml-1">desde el mes pasado</span>
          </div>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Recent Activity -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h3>
          <div class="space-y-4">
            <div
              v-for="activity in recentActivity"
              :key="activity.id"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div :class="activity.iconBg" class="rounded-full p-2">
                <el-icon :size="16" :class="activity.iconColor">
                  <component :is="activity.icon" />
                </el-icon>
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">{{ activity.title }}</p>
                <p class="text-xs text-gray-500">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
          <div class="grid grid-cols-2 gap-4">
            <el-button
              v-for="action in quickActions"
              :key="action.name"
              :type="action.type"
              class="h-16 flex-col"
              @click="handleQuickAction(action.name)"
            >
              <el-icon :size="20" class="mb-1">
                <component :is="action.icon" />
              </el-icon>
              <span class="text-xs">{{ action.name }}</span>
            </el-button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  House,
  ArrowDown,
  User,
  Setting,
  SwitchButton,
  Trophy,
  TrendCharts,
  UserFilled,
  Document,
  Notification,
  Plus,
  Upload,
  Download,
  DataAnalysis
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const stats = ref([
  {
    title: 'Total Usuarios',
    value: '2,543',
    change: '+12%',
    changeColor: 'text-coral-600',
    icon: UserFilled,
    iconBg: 'bg-celestial-50',
    iconColor: 'text-celestial-600'
  },
  {
    title: 'Ventas',
    value: '$45,234',
    change: '+8%',
    changeColor: 'text-coral-600',
    icon: TrendCharts,
    iconBg: 'bg-coral-50',
    iconColor: 'text-coral-600'
  },
  {
    title: 'Documentos',
    value: '1,234',
    change: '+3%',
    changeColor: 'text-coral-600',
    icon: Document,
    iconBg: 'bg-dogwood-50',
    iconColor: 'text-dogwood-600'
  },
  {
    title: 'Notificaciones',
    value: '56',
    change: '-2%',
    changeColor: 'text-cerise-600',
    icon: Notification,
    iconBg: 'bg-cerise-50',
    iconColor: 'text-cerise-600'
  }
])

const recentActivity = ref([
  {
    id: 1,
    title: 'Nuevo usuario registrado',
    time: 'Hace 2 minutos',
    icon: UserFilled,
    iconBg: 'bg-coral-50',
    iconColor: 'text-coral-600'
  },
  {
    id: 2,
    title: 'Documento actualizado',
    time: 'Hace 15 minutos',
    icon: Document,
    iconBg: 'bg-celestial-50',
    iconColor: 'text-celestial-600'
  },
  {
    id: 3,
    title: 'Nueva venta procesada',
    time: 'Hace 1 hora',
    icon: TrendCharts,
    iconBg: 'bg-dogwood-50',
    iconColor: 'text-dogwood-600'
  }
])

const quickActions = ref([
  { name: 'Crear', icon: Plus, type: 'primary' },
  { name: 'Subir', icon: Upload, type: 'success' },
  { name: 'Descargar', icon: Download, type: 'info' },
  { name: 'Analizar', icon: DataAnalysis, type: 'warning' }
])

async function handleCommand(command: string) {
  switch (command) {
    case 'profile':
      ElMessage.info('Perfil no implementado en la demo')
      break
    case 'settings':
      ElMessage.info('Configuración no implementada en la demo')
      break
    case 'logout':
      try {
        await ElMessageBox.confirm(
          '¿Estás seguro de que quieres cerrar sesión?',
          'Confirmar',
          {
            confirmButtonText: 'Sí, cerrar sesión',
            cancelButtonText: 'Cancelar',
            type: 'warning'
          }
        )
        authStore.logout()
        ElMessage.success('Sesión cerrada exitosamente')
        await router.push('/')
      } catch {
        // User cancelled
      }
      break
  }
}

function handleQuickAction(actionName: string) {
  ElMessage.info(`Acción "${actionName}" no implementada en la demo`)
}
</script>

<style scoped>
:deep(.el-dropdown-menu__item) {
  @apply flex items-center space-x-2;
}
</style>
