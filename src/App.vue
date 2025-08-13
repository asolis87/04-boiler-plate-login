<template>
  <div id="app" class="min-h-screen">
    <Suspense>
      <RouterView />
      <template #fallback>
        <div class="min-h-screen flex items-center justify-center">
          <div class="glass-effect rounded-2xl p-8">
            <div class="flex items-center space-x-3">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              <span class="text-white font-medium">Cargando...</span>
            </div>
          </div>
        </div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<style scoped>
#app {
  font-family: 'Inter', system-ui, sans-serif;
}
</style>
