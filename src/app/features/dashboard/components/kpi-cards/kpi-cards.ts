import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-kpi-cards',
  imports: [CommonModule, MatIconModule, MatCardModule, DecimalPipe],
  templateUrl: './kpi-cards.html',
  styleUrl: './kpi-cards.scss',
})
export class KpiCards {

  @Input() metrics: any;
  @Input() comparison: any;

  growth = 0;

  ngOnChanges(): void {
    if (this.comparison) {
      this.growth = this.comparison.growthPercentage || 0;
    }
  }

}
