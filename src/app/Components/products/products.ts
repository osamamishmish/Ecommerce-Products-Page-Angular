import { Component, inject ,signal} from '@angular/core';
import { ProductsService } from '../../Services/products';
import {ProductsDetails} from "../../models/products"

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
   private productsService = inject(ProductsService);

  products = signal<ProductsDetails[]>([]);

  ngOnInit(): void {
    this.productsService.getProductsByCategory('Electronics')
      .subscribe({
        next: (data) => {
          this.products.set(data);
        },
        error: (err) => {
          console.error(err);
        }
      });
  }

}
