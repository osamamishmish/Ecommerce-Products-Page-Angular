import { Component, signal } from '@angular/core';
import {  } from '@angular/router';
import { Navbar } from './Components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerce-app');
}
