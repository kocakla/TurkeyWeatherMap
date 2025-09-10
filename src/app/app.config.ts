import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';

/**
 * ApplicationConfig registers global providers like HttpClient and Router.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([])), // Register HttpClient with no interceptors
    provideRouter(appRoutes) // Register application routes
  ]
};
