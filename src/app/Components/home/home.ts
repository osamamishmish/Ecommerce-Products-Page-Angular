import { ProductsDetails } from './../../models/products';
import { Component , inject ,signal } from '@angular/core';
import { ProductsService } from '../../Services/products';


@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productsService = inject(ProductsService);
  products = signal<ProductsDetails[]>([]);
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
