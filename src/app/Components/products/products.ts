import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { ProductsService } from '../../Services/products';
import { ProductsDetails } from '../../models/products';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {

  private productsService = inject(ProductsService);

  allProducts = signal<ProductsDetails[]>([]);

  selectedCategory = signal<string>('All');

 categories = [
  'All',
  'electronics',
  'fashion',
  'home',
  'accessories',
  'sports'
];

  products = computed(() => {
  const category = this.selectedCategory().toLowerCase();

  if (category === 'all') {
    return this.allProducts();
  }

  return this.allProducts().filter(
    product => product.category?.toLowerCase() === category
  );
});
  changeCategory(category: string): void {
    console.log('Selected category:', category);
    this.selectedCategory.set(category);
  }

  ngOnInit(): void {
    this.productsService.getProducts().subscribe({
      next: (data) => {
        console.log('All products:', data);
        console.log('Available categories:', [...new Set(data.map(p => p.category))]);
 console.table(
  [...new Set(data.map(p => p.category))]
);
        this.allProducts.set(data);
      },
      error: (err) => console.error(err)
    });

  }
}
