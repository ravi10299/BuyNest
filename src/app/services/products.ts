import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductsData } from '../interface';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Products {
  apiUrl = 'http://localhost:3000/products';

  searchProductData = new BehaviorSubject<any[]>([]);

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

  getProductLimit(): Observable<ProductsData[]> {
    return this.http.get<ProductsData[]>(`${this.apiUrl}?limit=3`);
  }
}
