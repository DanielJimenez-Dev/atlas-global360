import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CountriesService } from '../../services/countries';
import { SearchBoxComponent } from '../../../shared/search-box/search-box';
import { CountryTableComponent } from '../../components/country-table/country-table';
import { LoadingSpinnerComponent } from '../../../shared/loading-spinner/loading-spinner';

@Component({
  selector: 'app-by-capital-page',
  standalone: true,
  imports: [
    CommonModule,
    SearchBoxComponent,    // Reconoce <shared-search-box>
    CountryTableComponent,  // Reconoce <countries-table>
    LoadingSpinnerComponent // Reconoce <shared-loading-spinner>
  ],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPageComponent {

  public countries: any[] = [];
  public isLoading: boolean = false;

  constructor(private countriesService: CountriesService) { }

  searchByCapital(term: string): void {
    this.isLoading = true;
    this.countriesService.searchCapital(term)
      .subscribe({
        next: (countries) => {
          this.countries = countries;
          this.isLoading = false; // ESTO ES LO QUE QUITA EL SPINNER
        },
        error: () => {
          this.isLoading = false; // También apagar si hay error
        }
      });
  }
}
