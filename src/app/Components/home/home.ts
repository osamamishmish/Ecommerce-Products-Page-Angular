import { Products } from './../../models/products';
import { Component , inject ,signal } from '@angular/core';
import { ProductsService } from '../../Services/products';
// import productDetails from '../../../../public/Data/products.json';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productsService = inject(ProductsService);
  products = signal<Products[]>([]);
  ngOnInit(): void {
    this.productsService.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
