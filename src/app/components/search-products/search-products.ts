import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';

import { Products } from '../../services/products';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-search-products',
  imports: [NgFor, CommonModule, RouterLink],
  templateUrl: './search-products.html',
  styleUrl: './search-products.css',
})
export class SearchProducts {
  productList: any[] = [];
  constructor(private porductSerice: Products) {}

  ngOnInit(): void {
    //service data.....

    this.porductSerice.searchProductData.subscribe((result) => {
      if (result.length) {
        this.productList = result;
      } else {
        // reload data....
        let data = localStorage.getItem('serachProducts');
        if (data) {
          this.productList = JSON.parse(data);
        }
      }
    });
  }
}
