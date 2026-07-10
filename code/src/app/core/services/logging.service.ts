import { Injectable, isDevMode } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggingService {

  /**
   * Log info to console in development mode only
   */
  log(message: any, ...optionalParams: any[]): void {
    if (isDevMode()) {
      console.log(message, ...optionalParams);
    }
  }

  /**
   * Log error to console (always, but can be extended to send to external service)
   */
  error(message: any, ...optionalParams: any[]): void {
    console.error(message, ...optionalParams);
  }

  /**
   * Log warning to console in development mode only
   */
  warn(message: any, ...optionalParams: any[]): void {
    if (isDevMode()) {
      console.warn(message, ...optionalParams);
    }
  }

  /**
   * Display alert to user
   * (Centrally controlled so it can be later replaced with Toasts)
   */
  alert(message: string): void {
    alert(message);
  }
}
