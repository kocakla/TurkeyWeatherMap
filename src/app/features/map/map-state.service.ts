import { Injectable, signal } from '@angular/core';

/**
 * MapStateService manages reactive state for map interactions
 * such as zoom level and selected boundary.
 */
@Injectable({ providedIn: 'root' })
export class MapStateService {
  zoom = signal<number>(6); // Default zoom level
  selectedBoundaryId = signal<string | null>(null); // null means no selection

  setZoom(level: number) {
    this.zoom.set(level); // Update zoom level
  }

  setSelectedBoundary(id: string | null) {
    this.selectedBoundaryId.set(id); // Update selected boundary
  }
}
