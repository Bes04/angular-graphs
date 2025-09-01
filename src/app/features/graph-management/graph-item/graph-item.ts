import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Graph, GraphType } from '../../../shared/models/graph.model';
import { ChartComponent } from '../../../shared/components/chart/chart';

@Component({
  selector: 'app-graph-item',
  imports: [CommonModule, ChartComponent],
  templateUrl: './graph-item.html',
  styleUrl: './graph-item.scss'
})
export class GraphItemComponent {

  @Input() graph!: Graph;
  @Output() graphDeleted = new EventEmitter<string>();

  showActions = false;

  getGraphTypeIcon(type: GraphType): string {
    if (type === GraphType.LINE) return '📈';
    if (type === GraphType.BAR) return '📊';
    return '📊';
  }

  getGraphTypeLabel(type: GraphType): string {
    if (type === GraphType.LINE) return 'Liniengraph';
    if (type === GraphType.BAR) return 'Balkendiagramm';
    return 'Graph';
  }

  onDelete(): void {
    if (confirm(`Graph "${this.graph.title}" löschen?`)) {
      this.graphDeleted.emit(this.graph.id);
    }
  }
}