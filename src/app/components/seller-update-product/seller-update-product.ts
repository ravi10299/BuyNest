import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Products } from '../../services/products';
import { FormsModule } from '@angular/forms';
import { ProductsData } from '../../interface';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-seller-update-product',
  imports: [FormsModule, NgIf],
  templateUrl: './seller-update-product.html',
  styleUrl: './seller-update-product.css',
})
export class SellerUpdateProduct {
  productData: ProductsData = {
    name: '',
    price: 0,
    category: '',
    description: '',
    imageUrl: '',
    quantity: 0,
  };

  loadProduct = false;

  constructor(
    private productService: Products,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');

      console.log(id);

      if (id) {
        this.productService.getProductById(id).subscribe((data) => {
          // console.log(data);

          this.productData = data;
          this.loadProduct = true;
          this.cdr.detectChanges();
        });
      }
    });
  }

  updateProduct(data: ProductsData) {
    // console.log(data);
    if (this.productData.id !== null) {
      this.productService.updateProduct(this.productData.id!, data).subscribe(() => {
        console.log('update product data sucessfully');
      });
    }
    this.router.navigate(['seller-product-list']);
  }
}
