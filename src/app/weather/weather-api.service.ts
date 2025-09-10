import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'; // Angular HTTP client
import { Observable, throwError } from 'rxjs'; // RxJS for reactive programming
import { catchError, retry } from 'rxjs/operators'; // Operators for error handling and retries
import { Weather } from './weather.model';
import { environment } from '../../environments/environment';

/**
 * WeatherApiService fetches weather data from backend API.
 */
@Injectable({ providedIn: 'root' })
export class WeatherApiService {
  private apiBase = environment.apiBaseUrl; // Base URL from environment

  constructor(private http: HttpClient) {}

  // Fetch current weather by city name
  getWeatherByCity(city: string): Observable<Weather> {
    const params = new HttpParams().set('location', city);

    return this.http.get<Weather>(`${this.apiBase}/Weather/current`, { params })
      .pipe(
        retry(2), // Retry up to 2 times before failing
        catchError(err => {
          console.error(`Weather API error for ${city}:`, err); // Log error to console
          return throwError(() => new Error(`Weather data for ${city} could not be retrieved ❗`)); // User-friendly error
        })
      );
  }
}