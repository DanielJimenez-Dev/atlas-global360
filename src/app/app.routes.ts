import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'countries',
        // Cargamos las rutas hijas directamente
        loadChildren: () => import('./countries/countries.routes').then(m => m.COUNTRIES_ROUTES),
    },
    {
        path: '**',
        redirectTo: 'countries/by-capital',
    }
];