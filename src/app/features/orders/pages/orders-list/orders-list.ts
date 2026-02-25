import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { OrderService } from '../../../../core/services/order.service';
import { Router } from '@angular/router';
import { MatCard } from "@angular/material/card";
import { MatIcon } from "@angular/material/icon";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatSortModule } from "@angular/material/sort";
import { MatTableModule } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { MatTable } from "@angular/material/table";
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-orders-list',
  templateUrl: './orders-list.html',
  styleUrls: ['./orders-list.scss'],
  imports: [
    MatCard,
    MatIcon,
    CommonModule,
    MatPaginator,
    MatTable,
    DatePipe,
    DecimalPipe,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatButtonModule],
  standalone: true,
  providers: [OrderService, DatePipe, DecimalPipe]
})
export class OrdersList implements OnInit {

  displayedColumns = [
    'orderNumber',
    'customerName',
    'total',
    'status',
    'createdAt',
    'actions'
  ];

  data: any[] = [];
  total = 0;
  pageSize = 10;
  pageIndex = 0;
  sortField = 'createdAt';
  sortDirection = 'desc';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private orderService: OrderService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders(
      this.pageIndex + 1,
      this.pageSize,
      this.sortField,
      this.sortDirection
    ).subscribe(res => {
      this.data = res.data;
      this.total = res.pagination.total;
    });
  }

  onPageChange(event: any) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadOrders();
  }

  onSortChange(event: any) {
    this.sortField = event.active;
    this.sortDirection = event.direction || 'desc';
    this.loadOrders();
  }

  goToNewOrder() {
    this.router.navigate(['/orders/new']);
  }

  deleteOrder(id: string) {
    if (!confirm('Confirma exclusão?')) return;

    this.orderService.deleteOrder(id).subscribe(() => {
      this.loadOrders();
    });
  }

  cancelOrder(id: string) {
    this.orderService.cancelOrder(id).subscribe(() => {
      this.loadOrders();
    });
  }

  editOrder(id: string) {
    this.router.navigate(['/orders', id, 'edit']);
  }

  //FUNCAO PRA IMPRIMIR ORDER
  printOrder(order: any) {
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


  exportCSV() {
    window.open(this.orderService.exportCSV(), '_blank');
  }

  exportPDF() {
    window.open(this.orderService.exportPDF(), '_blank');
  }
}
