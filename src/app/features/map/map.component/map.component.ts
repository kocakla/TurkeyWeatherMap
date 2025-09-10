import { Component, AfterViewInit, OnDestroy, inject } from '@angular/core';
import * as L from 'leaflet';
import { MapStateService } from '../../map/map-state.service';
import { ConfigService } from '../../../core/services/config.service';
import { WeatherApiService } from '../../../weather/weather-api.service';
import { BoundaryService } from '../../boundaries/boundary.service';
import { Weather } from '../../../weather/weather.model';
import { Province, District } from '../../boundaries/bounday.model';

/**
 * MapComponent handles Leaflet map, dynamic province/district markers, and weather popups.
 */
@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
  standalone: true
})
export class MapComponent implements AfterViewInit, OnDestroy {
  // Leaflet map instance
  private map!: L.Map;
  // Inject services
  private mapState = inject(MapStateService);
  private config = inject(ConfigService);
  private weatherApi = inject(WeatherApiService);
  private boundaryService = inject(BoundaryService);

  private markerLayer = L.layerGroup(); // Province/district markers
  private currentZoomLevel = -1; // Track zoom level changes
  // Weather data cache
  ngAfterViewInit(): void {
  this.map = L.map('map', { center: [39, 35], zoom: 6, minZoom: 4, maxZoom: 12 });
  
  L.tileLayer(this.config.mapTileUrl, { attribution: '&copy; OpenStreetMap contributors' }).addTo(this.map);
  this.markerLayer.addTo(this.map); // Add marker layer to map

  // load initial markers
  this.updateMarkers();

  // Update markers on zoom end
    this.map.on('zoomend', () => this.updateMarkers());
}

  private updateMarkers() {
  const zoom = this.map.getZoom();

  // Prevent reloading markers if still in the same zoom category
  if (this.currentZoomLevel === this.getZoomCategory(zoom)) return;
  this.currentZoomLevel = this.getZoomCategory(zoom);

  this.markerLayer.clearLayers();

  this.boundaryService.getProvinces().subscribe((provinces: Province[]) => {
    if (zoom < 7) {
      // Show only provinces with rating = 1
      provinces.filter(p => p.rating === 1).forEach((province) => {
        const marker = this.createWeatherMarker(province.lat, province.lon, province.name);
        this.markerLayer.addLayer(marker);
      });

    } else if (zoom >= 7 && zoom < 9) {
      // Show all provinces
      provinces.forEach((province) => {
        const marker = this.createWeatherMarker(province.lat, province.lon, province.name);
        this.markerLayer.addLayer(marker);
      });

    } else if (zoom >= 9) {
      // Show all districts within provinces
      provinces.forEach((province) => {
        province.districts.forEach((district: District) => {
          const marker = this.createWeatherMarker(district.lat, district.lon, district.name, province.name);
          this.markerLayer.addLayer(marker);
        });
      });
    }
  });
}

// Helper function to determine zoom category
private getZoomCategory(zoom: number): number {
  if (zoom < 7) return 1;       // Only provinces with rating = 1
  if (zoom >= 7 && zoom < 9) return 2;   // All provinces
  return 3;                     // Districts
}

  // Create a weather marker with popup
  private createWeatherMarker(lat: number, lon: number, name: string, provinceName?: string): L.Marker {
    const marker = L.marker([lat, lon]);

    this.weatherApi.getWeatherByCity(name).subscribe((w: Weather) => {
      if (!w?.conditionIcon) return;

      const iconUrl = w.conditionIcon.startsWith('//') ? 'https:' + w.conditionIcon : w.conditionIcon;

      const icon = L.icon({
        iconUrl,
        iconSize: [60, 60],
        iconAnchor: [30, 60],
      });

      marker.setIcon(icon);

      marker.bindPopup(
        `<b>${name}</b>${provinceName ? ', ' + provinceName : ''}<br>
         ${w.temperatureC}°C<br>${w.condition}`
      );
    });

    return marker;
  }
  
  ngOnDestroy(): void {
    this.map.remove(); // Clean up map instance
  }
}