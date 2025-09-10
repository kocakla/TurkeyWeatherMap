import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Province, District } from '../boundaries/bounday.model';

@Injectable({ providedIn: 'root' }) // Make service available application-wide
export class BoundaryService {
  // Inject HttpClient for making HTTP requests
  constructor(private http: HttpClient) {} 

  // Load and transform JSON data
getProvinces(): Observable<Province[]> {
  // Fetch and map data to Province and District interfaces
  return this.http.get<any[]>('/geo/turkey-geo.json').pipe(
    map((data: any[]) =>
      data.map((item: any) => ({
        name: item.Province,
        plateNumber: item.PlateNumber,
        lat: parseFloat(item.Coordinates.split(',')[0]), // Latitude
        lon: parseFloat(item.Coordinates.split(',')[1]), // Longitude
        rating: item.Rating ?? 0, // add rating (default 0 if missing)
        districts: (item.Districts || []).map((d: any) => ({
          name: d.District,
          lat: parseFloat(d.Coordinates.split(',')[0]),
          lon: parseFloat(d.Coordinates.split(',')[1])
        }))
      }))
    )
  );
}
}
