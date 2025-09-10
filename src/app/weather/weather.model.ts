export interface Weather {
  location: string;      // Location name
  country: string;       // Country name
  region: string;        // Region name
  temperatureC: number;  // Temperature in Celsius
  temperatureF: number;  // Temperature in Fahrenheit
  condition: string;     // Weather condition text
  conditionIcon: string; // URL to weather condition icon
  windKph: number;       // Wind speed in kilometers per hour
  humidity: number;      // Humidity percentage
  feelsLikeC: number;    // Feels like temperature in Celsius
  uvIndex: number;       // UV index
  lastUpdated: string;   // Last updated timestamp
}
