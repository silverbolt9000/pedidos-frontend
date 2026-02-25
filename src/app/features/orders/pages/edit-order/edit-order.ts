import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../../../core/services/order.service';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatSelect, MatOption } from "@angular/material/select";

@Component({
  selector: 'app-edit-order',
  imports: [MatFormField, MatLabel, MatSelect, MatOption, CommonModule, ReactiveFormsModule],
  templateUrl: './edit-order.html',
  styleUrl: './edit-order.scss',
})
export class EditOrder {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private ordersService = inject(OrderService);

  orderId!: string;
  order: any;

  statuses = [
    'Pendente',
    'Em andamento',
    'Pronto',
    'Entregue',
    'Cancelado'
  ];

  form = this.fb.group({
    status: ['', Validators.required]
  });

  ngOnInit(): void {
    this.orderId = this.route.snapshot.paramMap.get('id')!;

    this.ordersService.getOrder(this.orderId).subscribe((order: any) => {
      this.order = order;
      this.form.patchValue({
        status: order.status
      });
    });
  }

  save() {
    if (this.form.invalid) return;

    const newStatus = this.form.value.status!;

    this.ordersService.updateOrder(this.orderId, { status: newStatus })
      .subscribe(() => {

        if (newStatus === 'Pronto') {
          this.emitToPanel(this.order.orderNumber);
        }

        this.router.navigate(['/orders']);
      });
  }

  private emitToPanel(orderNumber: string) {
    console.log('Emitindo senha no painel:', orderNumber);

    // Aqui depois você pode integrar:
    // - WebSocket
    // - Socket.io
    // - Service compartilhado
  }

}
