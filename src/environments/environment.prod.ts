/**
 * Environment configuration for production.
 * This file will be used when building the app for production.
 */
export const environment = {
  production: true,                          
  apiBaseUrl: 'http://localhost:5038/api',  // Your production backend API
  mapTileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', // Leaflet tile layer
  //weatherApiKey: 'YOUR_PROD_API_KEY_HERE'   // API key for production
};
