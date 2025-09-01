import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UploadService, UploadResponse } from '../../../shared/services/upload';

@Component({
  selector: 'app-upload',
  imports: [CommonModule],
  templateUrl: './upload.html',
  styleUrl: './upload.scss'
})
export class UploadComponent {
  
  private uploadService = inject(UploadService);
  private router = inject(Router);

  selectedFiles: FileList | null = null;
  isUploading = false;
  uploadMessage = '';
  showSuccess = false;

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.selectedFiles = target.files;
    this.uploadMessage = '';
    this.showSuccess = false;
  }

  onUpload(): void {
    if (!this.selectedFiles || this.selectedFiles.length === 0) {
      this.uploadMessage = 'Bitte wählen Sie mindestens eine Datei aus.';
      return;
    }

    this.isUploading = true;
    this.uploadMessage = 'Upload läuft...';
    
    this.uploadService.uploadFiles(this.selectedFiles).subscribe({
      next: (response) => {
        this.isUploading = false;
        this.showSuccess = true;
        this.uploadMessage = response.message;
        
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 2000);
      },
      error: (error) => {
        console.error('Upload failed:', error);
        this.uploadMessage = 'Upload fehlgeschlagen.';
        this.isUploading = false;
      }
    });
  }

  getSelectedFileNames(): string {
    if (!this.selectedFiles) return '';
    const names = Array.from(this.selectedFiles).map(file => file.name);
    return names.join(', ');
  }

}