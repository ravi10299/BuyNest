import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Products } from '../../services/products';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-seller-add-product',
  imports: [FormsModule, NgIf, CommonModule],
  templateUrl: './seller-add-product.html',
  styleUrl: './seller-add-product.css',
})
export class SellerAddProduct {
  addProductMessage: string = '';

  constructor(private productServices: Products) {}

  addProduct(form: NgForm) {
    if (form.invalid) {
      return;
    }
    const product = form.value;

    // console.log(product);

    this.productServices.addNewProduct(product).subscribe({
      next: (result) => {
        // console.log('save', result);

        this.addProductMessage = 'Product added successfully';

        // reset form
        form.reset();
      },

      error: (err) => {
        // console.log(err);

        this.addProductMessage = 'Something went wrong';
      },
    });

    setTimeout(() => {
      this.addProductMessage = '';
    }, 300);
  }
}
