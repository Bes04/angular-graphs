import { Component, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GraphType, AggregationType, TimeRangePreset, GraphParameters } from '../../../shared/models/graph.model';

export interface GraphDialogResult {
  graph: {
    title: string;
    description: string;
    type: GraphType;
    parameters: GraphParameters;
  } | null;
}

@Component({
  selector: 'app-graph-dialog',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './graph-dialog.html',
  styleUrl: './graph-dialog.scss'
})
export class GraphDialogComponent {

  @Output() dialogClosed = new EventEmitter<void>();
  @Output() graphCreated = new EventEmitter<GraphDialogResult>();

  private fb = inject(FormBuilder);

  isVisible = false;
  graphForm!: FormGroup;

  graphTypes = [
    { value: GraphType.LINE, label: 'Liniengraph' },
    { value: GraphType.BAR, label: 'Balkendiagramm' }
  ];

  constructor() {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.graphForm = this.fb.group({
      title: ['', [Validators.required]],
      type: [GraphType.LINE, Validators.required]
    });
  }

  open(): void {
    this.isVisible = true;
    this.graphForm.reset({
      title: '',
      type: GraphType.LINE
    });
  }

  close(): void {
    this.isVisible = false;
    this.dialogClosed.emit();
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  onSubmit(): void {
    if (this.graphForm.valid) {
      const formValue = this.graphForm.value;

      const result: GraphDialogResult = {
        graph: {
          title: formValue.title,
          description: '',
          type: formValue.type,
          parameters: {
            timeRange: {
              start: new Date(),
              end: new Date(),
              preset: TimeRangePreset.LAST_24_HOURS
            },
            dataSource: 'dummy.log',
            filters: [],
            aggregation: AggregationType.COUNT,
            refreshInterval: 300
          }
        }
      };

      this.graphCreated.emit(result);
      this.close();
    } else {
      this.graphForm.markAllAsTouched();
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.graphForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.graphForm.get(fieldName);
    if (field && field.errors && field.errors['required']) {
      return 'Dieses Feld ist erforderlich';
    }
    return '';
  }

}
