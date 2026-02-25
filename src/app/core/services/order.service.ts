import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {

  private readonly API = 'https://pedidos-backend-hn2j.onrender.com/orders';

  constructor(private http: HttpClient) { }

  getOrders(
    page = 1,
    limit = 10,
    sort = 'createdAt',
    order = 'desc'
  ): Observable<any> {

    let params = new HttpParams()
      .set('page', page)
      .set('limit', limit)
      .set('sort', sort)
      .set('order', order);

    return this.http.get<any>(this.API, { params });
  }

  createOrder(order: Partial<Order>) {
    return this.http.post<Order>(this.API, order);
  }

  //acessar uma order
  getOrder(id: string) {
    return this.http.get<Order>(`${this.API}/${id}`);
  }

  updateOrder(id: string, order: Partial<Order>) {
    return this.http.patch<Order>(`${this.API}/${id}`, order);
  }

  deleteOrder(id: string) {
    return this.http.delete(`${this.API}/${id}`);
  }

  cancelOrder(id: string) {
    return this.http.patch(`${this.API}/${id}/cancel`, {});
  }

  exportCSV() {
    return `${this.API}/export`;
  }

  exportPDF() {
    return `${this.API}/export/pdf`;
  }
}
