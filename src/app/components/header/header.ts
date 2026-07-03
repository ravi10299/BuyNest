import { NgIf, NgFor, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Route, Router, RouterLink } from '@angular/router';
import { Auth } from '../../auth/auth';
import { Products } from '../../services/products';
import { UserAuth } from '../../auth/user-auth';

@Component({
  selector: 'app-header',
  imports: [NgIf, RouterLink, NgFor, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // serach start
  allProducts: any[] = [];
  filteredProducts: any[] = [];
  showSuggestions: boolean = false;
  // serach end

  menuType: string = 'default';
  loginUserName: string | null = '';
  loginClientName: string | null = '';

  cartItems = 0;
  constructor(
    private router: Router,

    private auth: Auth,
    private productService: Products,
    private userAuth: UserAuth,
  ) {}

  ngOnInit(): void {
    this.router.events.subscribe((val: any) => {
      if (val?.url) {
        // console.log('users:', localStorage.getItem('users'));
        // console.log('url:', val?.url);
        // console.log('includes users:', val?.url?.includes('seller-home'));

        if (
          localStorage.getItem('users') &&
          (val?.url?.includes('seller-home') ||
            val?.url?.includes('seller-add-product') ||
            val?.url?.includes('seller-product-list') ||
            val?.url?.includes('seller-update-product'))
        ) {
          const user = JSON.parse(localStorage.getItem('users')!);
          this.loginUserName = user.name;
          // console.log(this.loginUserName);
          // console.log('this is user seller area');
          this.menuType = 'users';
        }
        //client code here ....
        else if (localStorage.getItem('client')) {
          let clientStore = localStorage.getItem('client');
          let clientData = clientStore && JSON.parse(clientStore);
          this.loginClientName = clientData.name;
          this.menuType = 'client';
        } else {
          // console.log('this is outsite of user seller area');
          this.menuType = 'default';
        }
      }
    });
    // serach start....

    this.productService.getProductList().subscribe((result) => {
      this.allProducts = result;
      this.filteredProducts = result;
    });

    // cart section code...
    this.productService.cartItemCount();
    this.productService.cartData.subscribe((result) => {
      this.cartItems = result;
    });
  }

  searchProduct(query: string) {
    // console.log(query);

    if (!query) {
      this.showSuggestions = false;
      this.filteredProducts = [];
      return;
    }
    this.showSuggestions = true;
    this.filteredProducts = this.allProducts.filter(
      (item) =>
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.price.toString().includes(query),
    );

    // console.log(this.filteredProducts);

    this.productService.searchProductData.next(this.filteredProducts);

    //local store data...
    localStorage.setItem('serachProducts', JSON.stringify(this.filteredProducts));

    this.router.navigate([`/search/${query}`]);
  }
  selectProduct(item: any) {
    this.searchProduct(item);
    this.showSuggestions = false;
    // console.log(item);
    // console.log(this.showSuggestions);
  }

  logout() {
    // console.log('log out button was click');
    this.auth.logout();

    this.router.navigate(['/home']);
  }

  logoutClient() {
    this.userAuth.logout();
    this.router.navigate(['/user-auth']);
  }
}
