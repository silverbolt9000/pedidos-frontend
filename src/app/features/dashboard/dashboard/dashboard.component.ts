import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../../core/services/dashboard.service';
import { KpiCards } from "../components/kpi-cards/kpi-cards";
import { RevenueChart } from "../components/revenue-chart/revenue-chart";
import { StatusChart } from "../components/status-chart/status-chart";
import { TopProducts } from "../components/top-products/top-products";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    KpiCards,
    RevenueChart,
    StatusChart,
    TopProducts]
})
export class DashboardComponent implements OnInit {

  data: any;

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.dashboardService.loadDashboard().subscribe(res => {
      this.data = res;
    });
  }
}
