import { Component, OnInit, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ProductService, Product } from '../../../../core/services/product.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [MatTableModule, CurrencyPipe],
  templateUrl: './product-table.html',
})
export class ProductTable implements OnInit {

  private productService = inject(ProductService);

  displayedColumns = ['name', 'price'];
  dataSource: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (products: any) => this.dataSource = products,
      error: (err: any) => console.error(err)
    });
  }
}
