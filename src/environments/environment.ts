/**
 * Environment configuration for development.
 * Contains API base URLs and other environment-specific constants.
 */
export const environment = {
  production: false,                         // Flag to indicate dev mode
  apiBaseUrl: 'http://localhost:5038/api',   // Your local backend API
  mapTileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', // Leaflet tile layer
  //weatherApiKey: 'YOUR_DEV_API_KEY_HERE'     // Optional: API key if needed
};
