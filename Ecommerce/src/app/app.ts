import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { provideRouter } from '@angular/router';
import { ProductCategoryMenu } from './Components/product-category-menu/product-category-menu';
import { Search } from './Components/search/search';
import { CartStatus } from './Components/cart-status/cart-status';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterModule, ProductCategoryMenu,Search,CartStatus],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   title = signal('Ecommerce');
}
