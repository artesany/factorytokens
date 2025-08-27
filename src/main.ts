import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFunctions, getFunctions, connectFunctionsEmulator } from '@angular/fire/functions';

import { environment } from './environment';

const appFirebase = initializeApp(environment.firebaseConfig);
const functions = getFunctions(appFirebase);

// Si estamos en desarrollo, conectamos el emulador
if (!environment.production) {
  connectFunctionsEmulator(functions, 'localhost', 5001);
}

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(BrowserAnimationsModule),
    provideRouter(routes),

    provideFirebaseApp(() => appFirebase),
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
    provideFunctions(() => functions)
  ]
}).catch(err => console.error(err));
