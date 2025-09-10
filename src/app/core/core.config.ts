import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { globalHttpInterceptor } from './services/http-interceptor';

/**
 * Core application configuration.
 * This is where you configure global providers such as HttpClient, interceptors,
 * and any app-wide services.
 */
export const coreConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([globalHttpInterceptor])) // Register global HTTP interceptor
  ],
};
