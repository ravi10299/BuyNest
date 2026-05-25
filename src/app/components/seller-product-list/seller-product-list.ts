import { AsyncPipe, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Products } from '../../services/products';
import { ProductsData } from '../../interface';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-seller-product-list',
  imports: [RouterLink, NgFor, AsyncPipe],
  templateUrl: './seller-product-list.html',
  styleUrl: './seller-product-list.css',
})
export class SellerProductList {
  productList!: Observable<ProductsData[]>; // इसे observable ही रखें

  constructor(private productService: Products) {}

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct() {
    this.productList = this.productService.getProductList(); // सीधे assign करें
  }

  deleteProduct(id: any) {
    console.log(id);
    this.productService.deleteProduct(id!).subscribe({
      next: () => {
        // console.log('Product deleted successfully');
        this.loadProduct();
      },
      error: (err) => {
        console.log('Delete failed', err);
      },
    });
  }
}
