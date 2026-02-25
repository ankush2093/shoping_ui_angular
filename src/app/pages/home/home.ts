import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ProductService, Product } from '../../services/product/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

  products: Product[] = [];
  loading = false;  

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;   // start loader

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;   // stop loader
      },
      error: (err) => {
        console.error(err);
        this.loading = false;   // stop loader even on error
      }
    });
  }
}