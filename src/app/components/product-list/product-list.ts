import { Component } from '@angular/core';
import { Products } from '../../services/products';
import { ProductsData } from '../../interface';
import { CommonModule, NgFor } from '@angular/common';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, NgFor, RouterLink], // CommonModule import जरूरी है
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  productList!: Observable<ProductsData[]>; // इसे observable ही रखें

  constructor(private productService: Products) {}

  ngOnInit(): void {
    this.productList = this.productService.getProductList(); // सीधे assign करें
  }
}
