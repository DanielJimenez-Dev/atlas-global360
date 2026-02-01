import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; // Importación correcta y estándar
import { SidebarComponent } from './shared/sidebar/sidebar'; // Ajusta la ruta

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    RouterLink,
    RouterLinkActive,
    CommonModule // Esto incluye NgClass, NgIf y NgFor de forma segura
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('countryApp');
}