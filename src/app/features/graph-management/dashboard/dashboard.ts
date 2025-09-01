import { Component, ViewChild, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Graph } from '../../../shared/models/graph.model';
import { GraphListComponent } from '../graph-list/graph-list';
import { GraphDialogComponent, GraphDialogResult } from '../graph-dialog/graph-dialog';
import { GraphService } from '../../../shared/services/graph';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, GraphListComponent, GraphDialogComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {

  @ViewChild(GraphDialogComponent) graphDialog!: GraphDialogComponent;

  private graphService = inject(GraphService);
  private subscriptions = new Subscription();

  graphs: Graph[] = [];
  
  constructor() { }

  ngOnInit(): void {
    this.subscriptions.add(
      this.graphService.getGraphs().subscribe(graphs => {
        this.graphs = graphs;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  onAddNewGraph(): void {
    if (this.graphDialog) {
      this.graphDialog.open();
    }
  }

  onGraphDeleted(graphId: string): void {
    this.graphService.deleteGraph(graphId).subscribe();
  }



  onGraphCreated(graphResult: GraphDialogResult): void {
    if (graphResult.graph) {
      const newGraph: Graph = {
        ...graphResult.graph,
        id: this.generateGraphId(),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      this.graphService.addGraph(newGraph).subscribe();
    }
  }

  private generateGraphId(): string {
    return 'graph-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}