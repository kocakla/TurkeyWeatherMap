// Province-level data
export interface Province {
  name: string;          // Province name
  plateNumber: number;   // License plate number
  lat: number;           // Parsed latitude
  lon: number;           // Parsed longitude
  rating: number;        // Rating value
  districts: District[];
}

// District-level data
export interface District {
  name: string;         // District name 
  lat: number;          // Parsed latitude
  lon: number;          // Parsed longitude
}

