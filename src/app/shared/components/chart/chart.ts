import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart as ChartJS, registerables } from 'chart.js';
import { GraphData, GraphType } from '../../models/graph.model';

ChartJS.register(...registerables);

@Component({
  selector: 'app-chart',
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class ChartComponent {

  @Input() graphData: GraphData | null = null;
  @Input() graphType: GraphType = GraphType.LINE;
  @Input() height = 300;

  get chartData() {
    if (!this.graphData) {
      return { labels: [], datasets: [] };
    }
    return {
      labels: this.graphData.labels,
      datasets: this.graphData.datasets
    };
  }

  get chartType() {
    return this.graphType === GraphType.BAR ? 'bar' : 'line';
  }

  get chartOptions() {
    return {
      responsive: true,
      maintainAspectRatio: false
    };
  }

}