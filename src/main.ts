import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { Routes,provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { HttpClientModule } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(HttpClientModule),provideRouter(routes)
        ]  
        
    });