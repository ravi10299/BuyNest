import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { SellerAuth } from './components/seller-auth/seller-auth';
import { SellerHome } from './components/seller-home/seller-home';
import { sellerAuthGuard } from './seller-auth-guard';
import { SellerAddProduct } from './components/seller-add-product/seller-add-product';
import { ProductList } from './components/product-list/product-list';
import { SellerProductList } from './components/seller-product-list/seller-product-list';
import { SellerUpdateProduct } from './components/seller-update-product/seller-update-product';
import { SearchProducts } from './components/search-products/search-products';
import { ProductDeatils } from './components/product-deatils/product-deatils';
import { UsersAuth } from './usersComponents/users-auth/users-auth';
import { Carts } from './usersComponents/carts/carts';
import { userAuthGuard } from './user-auth-guard';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'seller-auth', component: SellerAuth },
  { path: 'seller-home', component: SellerHome, canActivate: [sellerAuthGuard] },
  { path: 'seller-add-product', component: SellerAddProduct, canActivate: [sellerAuthGuard] },
  { path: 'seller-product-list', component: SellerProductList, canActivate: [sellerAuthGuard] },
  // { path: 'product-list', component: ProductList, canActivate: [sellerAuthGuard] },

  {
    path: 'seller-update-product/:id',
    component: SellerUpdateProduct,
    canActivate: [sellerAuthGuard],
  },
  {
    path: 'product-details/:productId',
    component: ProductDeatils,
  },
  {
    path: 'search/:query',
    component: SearchProducts,
  },
  {
    path: 'user-auth',
    component: UsersAuth,
  },
  {
    path: 'user-cart',
    component: Carts,
    canActivate: [userAuthGuard],
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
