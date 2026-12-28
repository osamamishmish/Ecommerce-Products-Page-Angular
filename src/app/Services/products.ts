import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductsDetails } from '../models/products';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private productDetails = '/Data/products.json'; // replace with your URL

  getProducts(): Observable<ProductsDetails[]> {
    return this.http.get<ProductsDetails[]>(this.productDetails);
  }

 getProductById(id: number): Observable<ProductsDetails | undefined> {
    return this.getProducts().pipe(
      map(products => products.find(product => product.id === id))
    );
  }
  getProductsByCategory(category: string): Observable<ProductsDetails[]> {
    return this.getProducts().pipe(
      map(products => products.filter(product => product.category === category))
    );
  }
}
