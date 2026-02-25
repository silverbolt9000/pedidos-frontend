import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ProductTable } from '../../components/product-table/product-table';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [MatButtonModule, ProductTable],
  templateUrl: './products-list.html',
})
export class ProductList {
  private router = inject(Router);

  newProduct() {
    this.router.navigate(['/products/new']);
  }
}
