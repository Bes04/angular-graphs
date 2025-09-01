import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { Graph, GraphData, GraphType, AggregationType, TimeRangePreset } from '../models/graph.model';

@Injectable({
  providedIn: 'root'
})
export class GraphService {
  
  // Simple state management with BehaviorSubject
  private graphsSubject = new BehaviorSubject<Graph[]>([]);
  public graphs$ = this.graphsSubject.asObservable();

  constructor() {
    this.loadDummyGraphs();
  }

  getGraphs(): Observable<Graph[]> {
    return this.graphs$;
  }

  addGraph(graph: Graph): Observable<Graph> {
    const currentGraphs = this.graphsSubject.value;
    
    const graphWithData = {
      ...graph,
      data: this.generateSimpleDummyData(graph.type)
    };
    
    const updatedGraphs = [...currentGraphs, graphWithData];
    this.graphsSubject.next(updatedGraphs);
    
    return of(graphWithData);
  }

  updateGraph(updatedGraph: Graph): Observable<Graph> {
    const currentGraphs = this.graphsSubject.value;
    const index = currentGraphs.findIndex(g => g.id === updatedGraph.id);
    
    if (index !== -1) {
      const updatedGraphs = [...currentGraphs];
      updatedGraphs[index] = updatedGraph;
      this.graphsSubject.next(updatedGraphs);
    }
    
    return of(updatedGraph);
  }

  deleteGraph(graphId: string): Observable<void> {
    const currentGraphs = this.graphsSubject.value;
    const filteredGraphs = currentGraphs.filter(g => g.id !== graphId);
    this.graphsSubject.next(filteredGraphs);
    
    return of(undefined);
  }

  private loadDummyGraphs(): void {
    const dummyGraphs: Graph[] = [
      {
        id: 'demo-line',
        title: 'Test Liniengraph',
        description: 'Ein einfacher Testgraph',
        type: GraphType.LINE,
        parameters: {
          timeRange: {
            start: new Date('2024-01-01'),
            end: new Date('2024-01-02'),
            preset: TimeRangePreset.LAST_24_HOURS
          },
          dataSource: 'test.log',
          filters: [],
          aggregation: AggregationType.AVERAGE
        },
        data: this.generateSimpleDummyData(GraphType.LINE),
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-02')
      },
      {
        id: 'demo-bar',
        title: 'Test Balkendiagramm',
        description: 'Ein einfaches Balkendiagramm',
        type: GraphType.BAR,
        parameters: {
          timeRange: {
            start: new Date('2024-01-01'),
            end: new Date('2024-01-02'),
            preset: TimeRangePreset.LAST_24_HOURS
          },
          dataSource: 'test.log',
          filters: [],
          aggregation: AggregationType.COUNT
        },
        data: this.generateSimpleDummyData(GraphType.BAR),
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-02')
      }
    ];

    this.graphsSubject.next(dummyGraphs);
  }

  private generateSimpleDummyData(type: GraphType): GraphData {
    if (type === GraphType.BAR) {
      return {
        labels: ['Mo', 'Di', 'Mi', 'Do', 'Fr'],
        datasets: [{
          label: 'Anzahl',
          data: [10, 5, 8, 12, 6],
          backgroundColor: 'red',
          borderColor: 'red'
        }],
        lastUpdated: new Date()
      };
    }
    
    return {
      labels: ['Mo', 'Di', 'Mi', 'Do', 'Fr'],
      datasets: [{
        label: 'Werte',
        data: [20, 15, 25, 18, 22],
        backgroundColor: 'blue',
        borderColor: 'blue'
      }],
      lastUpdated: new Date()
    };
  }
}