// Environment variables configuration
export const env = {
  // API
  VITE_API_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  
  // App
  VITE_APP_NAME: import.meta.env.VITE_APP_NAME || 'Ink Masters',
  VITE_APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
  
  // Features
  VITE_ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  VITE_ENABLE_DEBUG: import.meta.env.VITE_ENABLE_DEBUG === 'true',
  
  // Social
  VITE_INSTAGRAM_URL: import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com',
  VITE_FACEBOOK_URL: import.meta.env.VITE_FACEBOOK_URL || 'https://facebook.com',
  VITE_TWITTER_URL: import.meta.env.VITE_TWITTER_URL || 'https://twitter.com',
};

// Validate required environment variables
export const validateEnv = () => {
  const required = ['VITE_API_URL'];
  const missing = required.filter(key => !import.meta.env[key]);
  
  if (missing.length > 0) {
    console.warn('Missing environment variables:', missing);
  }
};