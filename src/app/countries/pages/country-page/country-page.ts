import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CountriesService } from '../../services/countries';
import { switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-country-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './country-page.html',
  styleUrl: './country-page.scss'
})
export class CountryPageComponent implements OnInit {

  // Usamos undefined inicialmente para que el HTML muestre el mensaje de "Buscando..."
  public country?: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private countriesService: CountriesService
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params
      .pipe(
        switchMap(({ id }) => this.countriesService.searchCountryByAlphaCode(id))
      )
      .subscribe({
        next: (country) => {
          // Si no hay país, redirigimos
          if (!country) {
            this.router.navigateByUrl('');
            return; // Aquí sí va para cortar la ejecución
          }

          // Extraemos el objeto del array
          this.country = Array.isArray(country) ? country[0] : country;

          console.log('País cargado con éxito:', this.country);
        },
        error: (err) => {
          console.error('Error satelital:', err);
          this.router.navigateByUrl('');
        }
      });
  }
}
