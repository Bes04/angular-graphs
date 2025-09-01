import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Graph } from '../../../shared/models/graph.model';
import { GraphItemComponent } from '../graph-item/graph-item';

@Component({
  selector: 'app-graph-list',
  imports: [CommonModule, GraphItemComponent],
  templateUrl: './graph-list.html',
  styleUrl: './graph-list.scss'
})
export class GraphListComponent {

  @Input() graphs: Graph[] = [];
  @Output() graphDeleted = new EventEmitter<string>();

  trackByGraphId(index: number, graph: Graph): string {
    return graph.id;
  }

  onGraphDelete(graphId: string): void {
    this.graphDeleted.emit(graphId);
  }

}
