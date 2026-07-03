import { Component, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Products } from '../../services/products';
import { ProductsData } from '../../interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carousel.html',
  styleUrls: ['./carousel.css'],
})
export class Carousel implements OnInit, OnDestroy {
  currentIndex = 0; // विज़ुअल इंडेक्स
  intervalId: any;

  // उत्पाद सूची
  products: ProductsData[] = [];

  constructor(
    private privateService: Products,
    private cd: ChangeDetectorRef,
    private zone: NgZone,
  ) {}

  ngOnInit(): void {
    this.loadProduct();
    this.autoSlide();
  }

  loadProduct() {
    this.privateService.getProductLimit().subscribe((data) => {
      this.products = data;
      console.log(data);
    });
  }

  autoSlide(): void {
    this.zone.runOutsideAngular(() => {
      this.intervalId = setInterval(() => {
        this.zone.run(() => {
          this.currentIndex = (this.currentIndex + 1) % this.products.length;
          this.cd.detectChanges();
        });
      }, 3000);
    });
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.products.length;
  }

  prevSlide(): void {
    this.currentIndex = (this.currentIndex - 1 + this.products.length) % this.products.length;
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
