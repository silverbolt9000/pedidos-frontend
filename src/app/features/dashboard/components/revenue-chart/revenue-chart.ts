import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import {
  ChartConfiguration,
  ChartOptions
} from 'chart.js';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-revenue-chart',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, MatCardModule],
  templateUrl: './revenue-chart.html',
  styleUrls: ['./revenue-chart.scss']
})
export class RevenueChart implements OnChanges {

  @Input() data: any[] = [];

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: []
  };

  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    },
    elements: {
      line: {
        tension: 0.3
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  ngOnChanges(): void {
    if (!this.data) return;

    const labels = this.data.map(item =>
      new Date(item.date).toLocaleDateString('pt-BR')
    );

    const values = this.data.map(item => item.total);

    this.lineChartData = {
      labels,
      datasets: [
        {
          data: values,
          label: 'Faturamento',
          fill: true,
          borderWidth: 2
        }
      ]
    };
  }
}
