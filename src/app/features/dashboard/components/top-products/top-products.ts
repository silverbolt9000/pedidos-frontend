import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';

interface TopProduct {
  name: string;
  quantity: number;
  revenue?: number;
}

@Component({
  selector: 'app-top-products',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressBarModule
  ],
  templateUrl: './top-products.html',
  styleUrls: ['./top-products.scss']
})
export class TopProducts implements OnChanges {

  @Input() data: TopProduct[] = [];

  maxQuantity = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data?.length) {
      this.maxQuantity = Math.max(...this.data.map(p => p.quantity));
    }
  }

  getPercentage(quantity: number): number {
    if (!this.maxQuantity) return 0;
    return (quantity / this.maxQuantity) * 100;
  }
}
