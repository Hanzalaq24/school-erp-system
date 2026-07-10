import { ErrorHandler, Injectable, inject } from '@angular/core';
import { LoggingService } from '../services/logging.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private loggingService = inject(LoggingService);

  handleError(error: any): void {
    // Log the full error for debugging
    this.loggingService.error('Global Error:', error);
    
    // Show a user-friendly alert for certain types of errors if needed
    // In many cases, we might not want to alert for every JavaScript error
    // but for now we follow the pattern
    if (!error.message?.includes('ExpressionChangedAfterItHasBeenCheckedError')) {
        this.loggingService.alert('An unexpected error occurred. Please try again later.');
    }
  }
}
