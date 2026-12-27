import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Products } from '../models/products';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private productDetails = '/Data/products.json'; // replace with your URL

  getProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(this.productDetails);
  }

 getProductById(id: number): Observable<Products | undefined> {
    return this.getProducts().pipe(
      map(products => products.find(product => product.id === id))
    );
  }
}
