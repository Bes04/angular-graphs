
export interface Graph {
  id: string;
  title: string;
  description?: string;
  type: GraphType;
  parameters: GraphParameters;
  data?: GraphData;
  createdAt: Date;
  updatedAt: Date;
}

export interface GraphData {
  labels: string[];
  datasets: GraphDataset[];
  lastUpdated: Date;
}

export interface GraphDataset {
  label: string;
  data: number[];
  backgroundColor?: string;
  borderColor?: string;
}

export enum GraphType {
  LINE = 'line',
  BAR = 'bar'
}

export interface GraphParameters {
  timeRange: TimeRange;
  dataSource: string;
  filters: any[];
  aggregation: AggregationType;
  refreshInterval?: number;
}

export interface TimeRange {
  start: Date;
  end: Date;
  preset?: TimeRangePreset;
}

export enum TimeRangePreset {
  LAST_24_HOURS = 'last_24_hours'
}

export enum AggregationType {
  COUNT = 'count',
  AVERAGE = 'average'
}