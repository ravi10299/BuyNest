import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Products } from '../../services/products';

@Component({
  selector: 'app-carts',
  imports: [NgFor],
  templateUrl: './carts.html',
  styleUrl: './carts.css',
})
export class Carts {
  cartItems: any[] = [];

  constructor(private productService: Products) {}

  ngOnInit() {
    this.loadCartData();
  }

  loadCartData() {
    const data = localStorage.getItem('localCart');
    if (data) {
      this.cartItems = JSON.parse(data);
      console.log(this.cartItems);
    } else {
      this.cartItems = [];
    }
  }

  increase(item: any) {
    if (item.quantity < 20) item.quantity++;

    localStorage.setItem('localCart', JSON.stringify(this.cartItems));
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;

      localStorage.setItem('localCart', JSON.stringify(this.cartItems));
    }
  }

  get totalQuantity(): number {
    return this.cartItems.reduce((total, item) => {
      return total + item.quantity;
    }, 0);
  }

  get totalPrice(): number {
    return this.cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }

  remove(id: number) {
    this.cartItems = this.cartItems.filter((item) => item.id !== id);
    this.productService.removeItem(id!);
    localStorage.setItem('localCart', JSON.stringify(this.cartItems));
  }
}
