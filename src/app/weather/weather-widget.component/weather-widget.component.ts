import { Component, Input } from '@angular/core';
import { Weather } from '../weather.model';

/**
 * WeatherWidgetComponent displays a weather icon and temperature for a location.
 */
@Component({
  selector: 'app-weather-widget',
  templateUrl: `./weather-widget.component.html`,
  styleUrls: [`./weather-widget.component.scss`],
  standalone: true
})
// WeatherWidgetComponent displays a weather icon and temperature for a location.
export class WeatherWidgetComponent {
  @Input() weather!: Weather;
  
}

