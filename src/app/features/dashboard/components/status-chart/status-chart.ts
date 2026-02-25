import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';

interface StatusData {
  status: string;
  count: number;
}

@Component({
  selector: 'app-status-chart',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    BaseChartDirective
  ],
  templateUrl: './status-chart.html',
  styleUrls: ['./status-chart.scss']
})
export class StatusChart implements OnChanges {

  @Input() data: StatusData[] = [];

  public chartType: ChartType = 'doughnut';

  public chartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: [],
    datasets: []
  };

  public chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data?.length) {
      this.updateChart();
    }
  }

  private updateChart(): void {
    this.chartData = {
      labels: this.data.map((d: any) => d._id),
      datasets: [
        {
          data: this.data.map((d: any) => d.count),
          backgroundColor: [
            '#2f386a',
            '#4caf50',
            '#ff9800',
            '#f44336'
          ]
        }
      ]
    };
  }
}
