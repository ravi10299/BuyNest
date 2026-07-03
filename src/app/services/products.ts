import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductsData } from '../interface';
import { BehaviorSubject, map, Observable } from 'rxjs';
interface ProductResponse {
  data: ProductsData[];
}

@Injectable({
  providedIn: 'root',
})
export class Products {
  // apiUrl = 'http://localhost:3000/products';
  apiUrl = 'https://buynest-t63k.onrender.com/products';

  searchProductData = new BehaviorSubject<any[]>([]);
  cartData = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  getProductList(): Observable<ProductsData[]> {
    return this.http.get<ProductsData[]>(this.apiUrl);
  }
  getProductById(id: any): Observable<ProductsData> {
    return this.http.get<ProductsData>(`${this.apiUrl}/${id}`);
  }
  addNewProduct(product: ProductsData): Observable<ProductsData> {
    console.log(product);
    return this.http.post<ProductsData>(this.apiUrl, product);
  }

  deleteProduct(id: any): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateProduct(id: number, product: ProductsData): Observable<ProductsData> {
    return this.http.put<ProductsData>(`${this.apiUrl}/${id}`, product);
  }

  //old version.........
  // getProductLimit(): Observable<ProductsData[]> {
  //   return this.http.get<ProductsData[]>(`${this.apiUrl}?limit=3`);
  // }

  //new version...

  getProductLimit(): Observable<ProductsData[]> {
    return this.http
      .get<ProductResponse>(`${this.apiUrl}?_page=1&_per_page=7`)
      .pipe(map((res) => res.data));
  }

  // localAddToCard(data: ProductsData) {
  //   let cardData = [];
  //   let localCart = localStorage.getItem('localCart');
  //   if (!localCart) {
  //     localStorage.setItem('localCart', JSON.stringify([data]));
  //   } else {
  //     console.log('alredy have this product data...');
  //   }
  // }

  // add to cart item code .................
  localAddToCard(data: ProductsData) {
    // Get existing cart data from localStorage
    let localCart = localStorage.getItem('localCart');

    // If cart doesn't exist, create a new cart with the current product
    if (!localCart) {
      localStorage.setItem('localCart', JSON.stringify([data]));
    } else {
      // Convert JSON string into an array of products
      let cartData: ProductsData[] = JSON.parse(localCart);

      // Check whether the product already exists in the cart
      let existingProduct = cartData.find((item) => item.id === data.id);

      if (existingProduct) {
        // Product already exists
        // Update its quantity instead of adding a duplicate
        existingProduct.quantity = data.quantity;

        console.log('Product quantity updated');
      } else {
        // Product does not exist
        // Add the new product to the cart
        cartData.push(data);

        console.log('New product added to cart');
      }

      // Save the updated cart back to localStorage
      localStorage.setItem('localCart', JSON.stringify(cartData));
      this.cartData.next(cartData.length);
    }
  }
  cartItemCount() {
    let localCart = localStorage.getItem('localCart');

    if (localCart) {
      let cartData = JSON.parse(localCart);
      this.cartData.next(cartData.length);
    } else {
      this.cartData.next(0);
    }
  }

  //remove to cart.....
  removeItem(productId: number) {
    let cartData: ProductsData[] = JSON.parse(localStorage.getItem('localCart') || '[]');

    cartData = cartData.filter((item) => item.id !== productId);

    localStorage.setItem('localCart', JSON.stringify(cartData));

    this.cartData.next(cartData.length);
  }
}
