import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountriesService } from '../../services/countries';
import { SearchBoxComponent } from '../../../shared/search-box/search-box';
import { CountryTableComponent } from '../../components/country-table/country-table';

@Component({
  selector: 'app-by-country-page',
  standalone: true,
  imports: [CommonModule, SearchBoxComponent, CountryTableComponent],
  templateUrl: './by-country-page.html',
})
export class ByCountryPageComponent {
  public countries: any[] = [];

  constructor(private countriesService: CountriesService) { }

  searchByCountry(term: string): void {
    this.countriesService.searchCountry(term)
      .subscribe(countries => {
        this.countries = countries;
      });
  }
}