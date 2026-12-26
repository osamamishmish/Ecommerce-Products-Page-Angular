import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Products } from '../models/products';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private productDetails = '../../../public/Data/products.json'; // replace with your URL

  getProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(this.productDetails);
  }

  getProductById(id: number): Observable<Products> {
    return this.http.get<Products>(`${this.productDetails}/${id}`);
  }
}
