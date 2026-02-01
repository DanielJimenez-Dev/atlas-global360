import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CountriesService {

  private apiUrl: string = 'https://restcountries.com/v3.1';

  constructor(private http: HttpClient) { }

  searchCapital(term: string): Observable<any[]> {
    const url = `${this.apiUrl}/capital/${term}`;
    return this.http.get<any[]>(url)
      .pipe(
        catchError(() => of([]))
      );
  }

  searchCountry(term: string): Observable<any[]> {
    const url = `${this.apiUrl}/name/${term}`;
    return this.http.get<any[]>(url)
      .pipe(
        catchError(() => of([]))
      );
  }

  // Añade este método a tu clase CountriesService
  searchRegion(region: string): Observable<any[]> {
    const url = `${this.apiUrl}/region/${region}`;
    return this.http.get<any[]>(url)
      .pipe(
        catchError(() => of([]))
      );
  }
  // método para buscar un país específico por su código Alpha Code (CCA3)
  searchCountryByAlphaCode(code: string): Observable<any | null> {
    const url = `${this.apiUrl}/alpha/${code}`;
    return this.http.get<any[]>(url)
      .pipe(
        // La API devuelve un arreglo, tomamos el primer elemento
        map(countries => countries.length > 0 ? countries[0] : null),
        catchError(() => of(null))
      );
  }

}