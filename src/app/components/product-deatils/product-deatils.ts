import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../services/products';
import { ProductsData } from '../../interface';

@Component({
  selector: 'app-product-deatils',
  imports: [],
  templateUrl: './product-deatils.html',
  styleUrl: './product-deatils.css',
})
export class ProductDeatils {
  productData: undefined | ProductsData;
  constructor(
    private route: ActivatedRoute,
    private productService: Products,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    let productId = this.route.snapshot.paramMap.get('productId');
    console.log(productId);
    this.productService.getProductById(productId).subscribe((result) => {
      // console.log(result);
      this.productData = result;
      this.cdr.detectChanges();
    });
  }

  productQuantity = 1;

  handleQuantity(val: string) {
    if (this.productQuantity < 20 && val === 'plus') {
      this.productQuantity += 1;
    }

    if (this.productQuantity > 1 && val === 'min') {
      this.productQuantity -= 1;
    }
  }
}
