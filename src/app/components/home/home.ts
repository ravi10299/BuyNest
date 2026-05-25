import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { ProductList } from '../product-list/product-list';

@Component({
  selector: 'app-home',
  imports: [Carousel, ProductList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
