import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ProductService } from '../../../../core/services/product.service';

@Component({
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss'
})
export class ProductForm {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private productService = inject(ProductService);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    price: [0, Validators.required],
  });

  save() {
    if (this.form.invalid) return;

    this.productService.create(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => console.error(err)
    });
  }

  cancel() {
    this.router.navigate(['/products']);
  }
}
