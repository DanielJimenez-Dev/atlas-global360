import { CommonModule } from '@angular/common'; // Para el *ngFor y *ngIf
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';   // ¡ESTE ES EL QUE HACE QUE FUNCIONE EL BOTÓN!

@Component({
  selector: 'countries-table',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink // <--- Agrégalo aquí si no está
  ],
  templateUrl: './country-table.html',
  styleUrl: './country-table.scss'
})
export class CountryTableComponent {
  @Input() public countries: any[] = [];
}