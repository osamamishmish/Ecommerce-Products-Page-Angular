import { Component, inject, signal, OnInit } from '@angular/core';
import { ProductsService } from '../../Services/products';
import { ProductsDetails } from '../../models/products';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  imports: [],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails implements OnInit {

  productDetails = inject(ProductsService);
  route = inject(ActivatedRoute);

  theDetails = signal<ProductsDetails | undefined>(undefined);

  relatedProducts = signal<ProductsDetails[]>([]);

  quantity = signal(1);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productDetails.getProductById(id).subscribe(data => {
      this.theDetails.set(data);
    });

    this.productDetails.getRelatedProducts(id).subscribe(data => {
      this.relatedProducts.set(data);
    });
  }
}
