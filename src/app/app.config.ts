import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { routes } from './app.routes';
// Import your reducers and effects here (see Step 3)
import { dashboardFilterReducer } from './store/filter.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Provide the store with your root reducer
    provideStore({ dashboardFilterState: dashboardFilterReducer })
  ]
};
