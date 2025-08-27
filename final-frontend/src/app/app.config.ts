import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { DialogService } from 'primeng/dynamicdialog';
import { MessageService } from 'primeng/api'
import { provideHttpClient } from '@angular/common/http';
import StylePreset from './presets';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
    providers: [
        provideHttpClient(),
        DialogService,
        MessageService,
        provideBrowserGlobalErrorListeners(),
        provideAnimationsAsync(),
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideRouter(routes),
        providePrimeNG({
            theme: {
                preset: StylePreset,
                options: {
                    // just to match with documentation. 
                    prefix: 'p',
                    cssLayer: false
                }
            },
            ripple: true,
            // inputVariant: 'filled' 
        })
    ]
};
