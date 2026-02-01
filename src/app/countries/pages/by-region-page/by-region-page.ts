import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountriesService } from '../../services/countries';
import { CountryTableComponent } from '../../components/country-table/country-table';

// Tipo estricto para garantizar precisión satelital
type Region = 'America' | 'Asia' | 'Africa' | 'Europe' | 'Oceania';

@Component({
  selector: 'app-by-region-page',
  standalone: true,
  imports: [CommonModule, CountryTableComponent],
  templateUrl: './by-region-page.html',
  styleUrl: './by-region-page.scss'
})
export class ByRegionPageComponent {

  public countries: any[] = [];
  public regions: Region[] = ['America', 'Asia', 'Africa', 'Europe', 'Oceania'];
  public selectedRegion?: Region;

  constructor(private countriesService: CountriesService) { }

  searchByRegion(region: Region): void {
    this.selectedRegion = region;

    this.countriesService.searchRegion(region)
      .subscribe(countries => {
        this.countries = countries;
      });
  }
}