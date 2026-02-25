import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ProductService } from '../../../../core/services/product.service';
import { OrderService } from '../../../../core/services/order.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

// Angular Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.html',
  styleUrls: ['./order-form.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatTooltipModule
  ]
})
export class OrderForm implements OnInit {
  form: FormGroup;
  products: any[] = [];

  // Colunas da tabela - ajustado para corresponder ao HTML
  displayedColumns = ['product', 'unitPrice', 'quantity', 'total', 'actions'];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private orderService: OrderService,
    private router: Router
  ) {
    this.form = this.fb.group({
      customerName: ['', Validators.required],
      notes: [''], // Adicionado campo notes
      items: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  private printReceipt(order: any) {

    const now = new Date();

    const itemsHtml = order.items.map((item: any) => `
    <div style="display:flex; justify-content:space-between;">
      <span>${item.productName}</span>
      <span>R$ ${item.unitPrice.toFixed(2)}</span>
    </div>
  `).join('');

    const receiptContent = `
    <div style="font-family: monospace; width: 280px;">
      <h2 style="text-align:center;">SUA EMPRESA</h2>
      <h2 style="text-align:center;">PEDIDO</h2>
      <p style="text-align:center;">
        ${now.toLocaleDateString()} ${now.toLocaleTimeString()}
      </p>
      <hr/>
      ${itemsHtml}
      <hr/>
      <h3 style="text-align:center;">Senha: ${order.orderNumber}</h3>
    </div>
  `;

    const printWindow = window.open('', '', 'width=300,height=600');
    printWindow?.document.write(receiptContent);
    printWindow?.document.close();
    printWindow?.focus();
    printWindow?.print();
    printWindow?.close();
  }

  get items(): FormArray {
    return this.form.get('items') as FormArray;
  }

  get itemsArray() {
    return this.items.controls;
  }

  calculateTotal(): number {
    return this.items.controls.reduce((sum, control) => {
      const item = control.value;
      return sum + (item.product.price * item.quantity);
    }, 0);
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (error) => {
        console.error('Erro ao carregar produtos:', error);
      }
    });
  }

  // CORRIGIDO: Recebe o produto completo, não apenas o ID
  addItem(product: any, quantity: number) {
    if (product && quantity > 0) {
      const itemGroup = this.fb.group({
        product: [product, Validators.required],
        quantity: [quantity, [Validators.required, Validators.min(1)]]
      });
      this.items.push(itemGroup);
    }
  }

  removeItem(index: number) {
    this.items.removeAt(index);
  }

  submit() {
    if (this.form.invalid) {
      Object.keys(this.form.controls).forEach(key => {
        const control = this.form.get(key);
        control?.markAsTouched();
      });
      return;
    }

    if (this.items.length === 0) {
      alert('Adicione pelo menos um item ao pedido');
      return;
    }

    // Prepara os dados para envio
    const orderData = {
      customerName: this.form.get('customerName')?.value,
      notes: this.form.get('notes')?.value,
      items: this.items.value.map((item: any) => ({
        product: item.product._id || item.product.id, // Ajuste conforme seu modelo
        quantity: item.quantity,
        price: item.product.price
      }))
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (createdOrder) => {

        this.printReceipt(createdOrder);

        this.router.navigate(['/orders']);
      },
      error: (error) => {
        console.error('Erro ao criar pedido:', error);
      }
    });
  }
}
