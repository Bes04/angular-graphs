import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface UploadResponse {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  // TODO: Connect to real backend
  uploadFiles(files: FileList): Observable<UploadResponse> {
    return of({
      success: true,
      message: 'TODO: Upload Files to Spring Boot Backend'
    });
  }

}