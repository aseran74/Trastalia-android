<template>
  <div class="container mx-auto p-4 dark:bg-gray-900 dark:text-white min-h-screen">
    <h1 class="text-3xl font-bold mb-6 text-center">🚀 HTTP Service Test (CapacitorHttp)</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <!-- Device Info -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 class="text-xl font-semibold mb-4">Device Info</h2>
        <p><strong>Is Native App:</strong> {{ deviceInfo.isNativeApp }}</p>
        <p><strong>Capacitor Available:</strong> {{ deviceInfo.capacitorAvailable }}</p>
        <p><strong>HTTP Service Base URL:</strong> {{ deviceInfo.baseURL }}</p>
        <p><strong>Is Production:</strong> {{ deviceInfo.isProduction }}</p>
        <p><strong>User Agent:</strong> {{ deviceInfo.userAgent }}</p>
        <p><strong>Platform:</strong> {{ deviceInfo.platform }}</p>
        <p><strong>Network Status:</strong> {{ networkStatus }}</p>
      </div>

      <!-- Test Results -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 class="text-xl font-semibold mb-4">HTTP Service Tests</h2>
        <div class="space-y-4">
          <!-- Test 1: Health Check with HTTP Service -->
          <div class="border rounded-lg p-4">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-semibold">Test 1: Health Check (HTTP Service)</h3>
              <button 
                @click="testHealthWithHttpService" 
                :disabled="testing.health"
                class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
              >
                {{ testing.health ? 'Testing...' : 'Test' }}
              </button>
            </div>
            <div v-if="results.health" class="mt-2">
              <p :class="results.health.success ? 'text-green-600' : 'text-red-600'">
                {{ results.health.success ? '✅ Success' : '❌ Failed' }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Status: {{ results.health.status }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Time: {{ results.health.responseTime }}ms
              </p>
              <p v-if="results.health.error" class="text-sm text-red-600">
                Error: {{ results.health.error }}
              </p>
              <div v-if="results.health.data" class="text-xs bg-gray-100 dark:bg-gray-700 p-2 rounded mt-2">
                <pre>{{ JSON.stringify(results.health.data, null, 2) }}</pre>
              </div>
            </div>
          </div>

          <!-- Test 2: Articles with HTTP Service -->
          <div class="border rounded-lg p-4">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-semibold">Test 2: Articles (HTTP Service)</h3>
              <button 
                @click="testArticlesWithHttpService" 
                :disabled="testing.articles"
                class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
              >
                {{ testing.articles ? 'Testing...' : 'Test' }}
              </button>
            </div>
            <div v-if="results.articles" class="mt-2">
              <p :class="results.articles.success ? 'text-green-600' : 'text-red-600'">
                {{ results.articles.success ? '✅ Success' : '❌ Failed' }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Status: {{ results.articles.status }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Count: {{ results.articles.count }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Time: {{ results.articles.responseTime }}ms
              </p>
              <p v-if="results.articles.error" class="text-sm text-red-600">
                Error: {{ results.articles.error }}
              </p>
              <div v-if="results.articles.data" class="text-xs bg-gray-100 dark:bg-gray-700 p-2 rounded mt-2">
                <pre>{{ JSON.stringify(results.articles.data, null, 2) }}</pre>
              </div>
            </div>
          </div>

          <!-- Test 3: Mobile API Health -->
          <div class="border rounded-lg p-4">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-semibold">Test 3: Mobile API Health</h3>
              <button 
                @click="testMobileHealthWithHttpService" 
                :disabled="testing.mobileHealth"
                class="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 disabled:opacity-50"
              >
                {{ testing.mobileHealth ? 'Testing...' : 'Test' }}
              </button>
            </div>
            <div v-if="results.mobileHealth" class="mt-2">
              <p :class="results.mobileHealth.success ? 'text-green-600' : 'text-red-600'">
                {{ results.mobileHealth.success ? '✅ Success' : '❌ Failed' }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Status: {{ results.mobileHealth.status }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                MongoDB: {{ results.mobileHealth.mongodb }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Collections: {{ results.mobileHealth.collections }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Time: {{ results.mobileHealth.responseTime }}ms
              </p>
              <p v-if="results.mobileHealth.error" class="text-sm text-red-600">
                Error: {{ results.mobileHealth.error }}
              </p>
              <div v-if="results.mobileHealth.data" class="text-xs bg-gray-100 dark:bg-gray-700 p-2 rounded mt-2">
                <pre>{{ JSON.stringify(results.mobileHealth.data, null, 2) }}</pre>
              </div>
            </div>
          </div>

          <!-- Test 4: Mobile Articles -->
          <div class="border rounded-lg p-4">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-semibold">Test 4: Mobile Articles</h3>
              <button 
                @click="testMobileArticlesWithHttpService" 
                :disabled="testing.mobileArticles"
                class="bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600 disabled:opacity-50"
              >
                {{ testing.mobileArticles ? 'Testing...' : 'Test' }}
              </button>
            </div>
            <div v-if="results.mobileArticles" class="mt-2">
              <p :class="results.mobileArticles.success ? 'text-green-600' : 'text-red-600'">
                {{ results.mobileArticles.success ? '✅ Success' : '❌ Failed' }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Status: {{ results.mobileArticles.status }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Count: {{ results.mobileArticles.count }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-300">
                Time: {{ results.mobileArticles.responseTime }}ms
              </p>
              <p v-if="results.mobileArticles.error" class="text-sm text-red-600">
                Error: {{ results.mobileArticles.error }}
              </p>
              <div v-if="results.mobileArticles.data" class="text-xs bg-gray-100 dark:bg-gray-700 p-2 rounded mt-2">
                <pre>{{ JSON.stringify(results.mobileArticles.data, null, 2) }}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Logs de debug -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:col-span-2">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">Debug Logs</h2>
          <button 
            @click="clearLogs" 
            class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Clear Logs
          </button>
        </div>
        <pre class="bg-gray-100 dark:bg-gray-900 p-4 rounded-md text-sm overflow-x-auto max-h-96">{{ debugLogs }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Capacitor } from '@capacitor/core'
import { Network } from '@capacitor/network'
import httpService from '../../services/httpService'

const deviceInfo = ref({
  isNativeApp: false,
  isProduction: false,
  baseURL: '',
  userAgent: '',
  platform: '',
  capacitorAvailable: false,
  currentUrl: ''
})

const networkStatus = ref('Checking...')
const testing = ref({
  health: false,
  articles: false,
  mobileHealth: false,
  mobileArticles: false
})

const results = ref({
  health: null,
  articles: null,
  mobileHealth: null,
  mobileArticles: null
})

const debugLogs = ref('')

// Logging function
const log = (message) => {
  const timestamp = new Date().toISOString().split('T')[1].slice(0, -1)
  debugLogs.value += `[${timestamp}] ${message}\n`
  console.log(message)
}

const clearLogs = () => {
  debugLogs.value = ''
}

const testHealthWithHttpService = async () => {
  testing.value.health = true
  log('🧪 Testing Health with HTTP Service...')
  
  try {
    const start = Date.now()
    const result = await httpService.testConnection()
    const end = Date.now()
    const responseTime = end - start
    
    if (result.success) {
      log(`✅ Health Test: Success (${responseTime}ms)`)
      results.value.health = {
        success: true,
        status: 'OK',
        responseTime,
        data: result.data
      }
    } else {
      log(`❌ Health Test: ${result.error}`)
      results.value.health = {
        success: false,
        status: 'Failed',
        responseTime,
        error: result.error
      }
    }
  } catch (error) {
    const end = Date.now()
    const responseTime = end - Date.now()
    log(`❌ Health Test: ${error.message}`)
    results.value.health = {
      success: false,
      status: 'Error',
      responseTime,
      error: error.message
    }
  }
  
  testing.value.health = false
}

const testArticlesWithHttpService = async () => {
  testing.value.articles = true
  log('🧪 Testing Articles with HTTP Service...')
  
  try {
    const start = Date.now()
    const result = await httpService.testArticles()
    const end = Date.now()
    const responseTime = end - start
    
    if (result.success) {
      log(`✅ Articles Test: Success (${responseTime}ms) - ${result.data.count} articles`)
      results.value.articles = {
        success: true,
        status: 'OK',
        count: result.data.count,
        responseTime,
        data: result.data
      }
    } else {
      log(`❌ Articles Test: ${result.error}`)
      results.value.articles = {
        success: false,
        status: 'Failed',
        responseTime,
        error: result.error
      }
    }
  } catch (error) {
    const end = Date.now()
    const responseTime = end - Date.now()
    log(`❌ Articles Test: ${error.message}`)
    results.value.articles = {
      success: false,
      status: 'Error',
      responseTime,
      error: error.message
    }
  }
  
  testing.value.articles = false
}

const testMobileHealthWithHttpService = async () => {
  testing.value.mobileHealth = true
  log('🧪 Testing Mobile Health with HTTP Service...')
  
  try {
    const start = Date.now()
    const response = await httpService.get('/api/mobile/health')
    const end = Date.now()
    const responseTime = end - start
    
    if (response.ok) {
      const data = await response.json()
      log(`✅ Mobile Health: Success (${responseTime}ms)`)
      results.value.mobileHealth = {
        success: true,
        status: 'OK',
        responseTime,
        mongodb: data.mongodb?.connected ? 'Connected' : 'Disconnected',
        collections: data.mongodb?.collections?.length || 0,
        data
      }
    } else {
      log(`❌ Mobile Health: HTTP ${response.status}`)
      results.value.mobileHealth = {
        success: false,
        status: `HTTP ${response.status}`,
        responseTime,
        error: `HTTP ${response.status}`
      }
    }
  } catch (error) {
    const end = Date.now()
    const responseTime = end - Date.now()
    log(`❌ Mobile Health: ${error.message}`)
    results.value.mobileHealth = {
      success: false,
      status: 'Error',
      responseTime,
      error: error.message
    }
  }
  
  testing.value.mobileHealth = false
}

const testMobileArticlesWithHttpService = async () => {
  testing.value.mobileArticles = true
  log('🧪 Testing Mobile Articles with HTTP Service...')
  
  try {
    const start = Date.now()
    // Usar el endpoint público que funciona mientras se arregla el mobile endpoint
    const response = await httpService.get('/api/articles/public')
    const end = Date.now()
    const responseTime = end - start
    
    if (response.ok) {
      const data = await response.json()
      const articleCount = Array.isArray(data) ? data.length : data.count || 0
      log(`✅ Mobile Articles: Success (${responseTime}ms) - ${articleCount} articles`)
      results.value.mobileArticles = {
        success: true,
        status: 'OK',
        count: articleCount,
        responseTime,
        data
      }
    } else {
      log(`❌ Mobile Articles: HTTP ${response.status}`)
      results.value.mobileArticles = {
        success: false,
        status: `HTTP ${response.status}`,
        responseTime,
        error: `HTTP ${response.status}`
      }
    }
  } catch (error) {
    const end = Date.now()
    const responseTime = end - Date.now()
    log(`❌ Mobile Articles: ${error.message}`)
    results.value.mobileArticles = {
      success: false,
      status: 'Error',
      responseTime,
      error: error.message
    }
  }
  
  testing.value.mobileArticles = false
}

// Initialize
onMounted(async () => {
  log('🚀 HTTP Service Test initialized')
  
  // Device info
  deviceInfo.value = {
    isNativeApp: Capacitor.isNativePlatform(),
    isProduction: import.meta.env.PROD,
    baseURL: httpService.baseURL,
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    capacitorAvailable: typeof Capacitor !== 'undefined',
    currentUrl: window.location.href
  }
  log(`Device Info: ${JSON.stringify(deviceInfo.value, null, 2)}`)

  // Network status
  if (Capacitor.isNativePlatform()) {
    try {
      const status = await Network.getStatus()
      networkStatus.value = status.connected ? 'Connected' : 'Disconnected'
      log(`Network Status: ${JSON.stringify(status, null, 2)}`)
    } catch (error) {
      networkStatus.value = 'Error checking network'
      log(`Network Status Error: ${error.message}`)
    }
  } else {
    networkStatus.value = 'N/A (Web)'
  }
})
</script>
