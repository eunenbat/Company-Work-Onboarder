import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import Aura from '@primeuix/themes/aura';
import Nora from '@primeuix/themes/nora'
import Lara from '@primeuix/themes/lara'
import Material from '@primeuix/themes/material'
import { DialogService } from 'primeng/dynamicdialog';
import { MessageService } from 'primeng/api'
import { provideHttpClient } from '@angular/common/http';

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
                preset: Aura,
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
