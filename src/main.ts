import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { MenuComponent } from './menu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MenuComponent],
  template: `<app-menu></app-menu>`
})
export class App {}

bootstrapApplication(App);