import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../app/features/ui/sidebar.component/sidebar.component';
import { MapComponent } from '../app/features/map/map.component/map.component';

/**
 * AppComponent is the root container for the application.
 * It includes the sidebar and map layout.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, MapComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})

// Root component of the application
export class AppComponent {
  title = 'Weather Map Project';
}
