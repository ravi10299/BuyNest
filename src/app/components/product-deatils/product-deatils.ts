import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Products } from '../../services/products';
import { ProductsData } from '../../interface';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-deatils',
  imports: [NgIf],
  templateUrl: './product-deatils.html',
  styleUrl: './product-deatils.css',
})
export class ProductDeatils {
  productData: undefined | ProductsData;
  productQuantity = 1;
  removeCart = false;
  constructor(
    private route: ActivatedRoute,
    private productService: Products,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  ngOnInit() {
    let productId = this.route.snapshot.paramMap.get('productId');
    console.log(productId);
    this.productService.getProductById(productId).subscribe((result) => {
      // console.log(result);
      this.productData = result;

      //check if product is already exists in cart
      let cartData = localStorage.getItem('localCart');
      if (cartData) {
        let items: ProductsData[] = JSON.parse(cartData);
        this.removeCart = items.some((item) => item.id === this.productData?.id);
      }

      this.cdr.detectChanges();
    });
  }

  handleQuantity(val: string) {
    if (this.productQuantity < 20 && val === 'plus') {
      this.productQuantity += 1;
    }

    if (this.productQuantity > 1 && val === 'min') {
      this.productQuantity -= 1;
    }
  }

  addToCard() {
    if (this.productData) {
      this.productData.quantity = this.productQuantity;
      if (localStorage.getItem('client')) {
        this.productService.localAddToCard(this.productData);
        // show remove button
        this.removeCart = true;
      } else {
        console.log('please login client (user)');
        this.router.navigate(['user-auth']);
      }
    }
  }

  //show remove button....
  removeFromCart() {
    if (this.productData) {
      this.productService.removeItem(this.productData.id!); //go to product service.....

      this.removeCart = false;
    }
  }
}
