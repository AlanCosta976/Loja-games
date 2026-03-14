import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-menu',
  imports: [MatToolbarModule, MatIconModule],
  templateUrl: './app/menu/menu.component.html',
  styleUrl: './app/menu/menu.component.css',
})
export class MenuComponent {}

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
