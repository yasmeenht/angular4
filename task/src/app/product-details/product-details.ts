import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { products } from '../products/products';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  id: number;
  product;

  constructor(private route: ActivatedRoute) {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = products.find(p => p.id === this.id);
  }
}
