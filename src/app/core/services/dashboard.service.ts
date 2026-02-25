import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardService {

  private api = 'https://pedidos-backend-hn2j.onrender.com';

  constructor(private http: HttpClient) { }

  getMetrics() {
    return this.http.get(`${this.api}/dashboard`);
  }

  getMonthlyComparison() {
    return this.http.get(`${this.api}/dashboard/monthly-comparison`);
  }

  getRevenueByDay() {
    return this.http.get(`${this.api}/dashboard/daily`);
  }

  getRevenueByMonth() {
    return this.http.get(`${this.api}/dashboard/monthly`);
  }

  getMonthlyReport() {
    return this.http.get(`${this.api}/dashboard/monthly-report`);
  }

  getOrdersByStatus() {
    return this.http.get(`${this.api}/dashboard/status`);
  }

  getTopProducts() {
    return this.http.get(`${this.api}/dashboard/top-products`);
  }

  loadDashboard() {
    return forkJoin({
      metrics: this.getMetrics(),
      comparison: this.getMonthlyComparison(),
      revenue: this.getRevenueByDay(),
      status: this.getOrdersByStatus(),
      topProducts: this.getTopProducts()
    });
  }
}
