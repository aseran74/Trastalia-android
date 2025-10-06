// Servicio HTTP alternativo para APKs usando CapacitorHttp
import { CapacitorHttp } from '@capacitor/core';
import { Capacitor } from '@capacitor/core';

class HttpService {
  constructor() {
    this.isNativeApp = Capacitor.isNativePlatform();
    this.baseURL = this.getBaseURL();
  }

  getBaseURL() {
    // Detectar si estamos en una app móvil de Capacitor
    const isNativeApp = window.Capacitor && window.Capacitor.isNativePlatform();
    const isProduction = import.meta.env.PROD;
    
    // Detectar si estamos en un dispositivo móvil por User Agent
    const isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    console.log('🔧 HTTP Service Config:', {
      isNativeApp,
      isProduction,
      isMobileDevice,
      userAgent: navigator.userAgent,
      platform: navigator.platform
    });
    
    // Para apps móviles (APK), SIEMPRE usar Railway
    if (isNativeApp || isMobileDevice) {
      console.log('🔧 Using Railway for mobile app (native/mobile detected)');
      return 'https://web-production-08299.up.railway.app';
    }
    
    // Para producción web, usar Railway
    if (isProduction) {
      console.log('🔧 Using Railway for web production');
      return 'https://web-production-08299.up.railway.app';
    }
    
    // Para desarrollo web, usar localhost
    console.log('🔧 Using localhost for web development');
    return 'http://localhost:3002';
  }

  async request(url, options = {}) {
    const fullURL = url.startsWith('http') ? url : `${this.baseURL}${url}`;
    
    console.log('🔧 HTTP Service Request:', {
      fullURL,
      isNativeApp: this.isNativeApp,
      options
    });

    try {
      if (this.isNativeApp) {
        // Usar CapacitorHttp para apps nativas (bypass CORS)
        const capacitorOptions = {
          url: fullURL,
          method: options.method || 'GET',
          headers: options.headers || {},
        };

        if (options.body) {
          capacitorOptions.data = options.body;
        }

        console.log('🔧 Using CapacitorHttp:', capacitorOptions);
        const response = await CapacitorHttp.request(capacitorOptions);
        
        return {
          ok: response.status >= 200 && response.status < 300,
          status: response.status,
          statusText: response.statusText || 'OK',
          json: async () => response.data,
          text: async () => JSON.stringify(response.data)
        };
      } else {
        // Usar fetch normal para web
        console.log('🔧 Using standard fetch:', { url: fullURL, options });
        return await fetch(fullURL, options);
      }
    } catch (error) {
      console.error('🔧 HTTP Service Error:', error);
      throw error;
    }
  }

  async get(url, options = {}) {
    return this.request(url, { ...options, method: 'GET' });
  }

  async post(url, body, options = {}) {
    return this.request(url, { 
      ...options, 
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
  }

  async put(url, body, options = {}) {
    return this.request(url, { 
      ...options, 
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
  }

  async delete(url, options = {}) {
    return this.request(url, { ...options, method: 'DELETE' });
  }

  // Método específico para testing de conectividad
  async testConnection() {
    try {
      console.log('🔧 Testing connection with HTTP Service...');
      const response = await this.get('/health');
      const data = await response.json();
      console.log('✅ Connection test successful:', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Connection test failed:', error);
      return { success: false, error: error.message };
    }
  }

  // Método específico para testing de artículos
  async testArticles() {
    try {
      console.log('🔧 Testing articles with HTTP Service...');
      // Usar el endpoint público que funciona mientras se arregla el mobile endpoint
      const response = await this.get('/api/articles/public');
      const data = await response.json();
      console.log('✅ Articles test successful:', data);
      return { success: true, data };
    } catch (error) {
      console.error('❌ Articles test failed:', error);
      return { success: false, error: error.message };
    }
  }
}

// Crear instancia singleton
const httpService = new HttpService();

export default httpService;
