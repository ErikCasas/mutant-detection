import { ErrorHandler, Injectable, Injector } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ErrorEvent {
  id: string;
  message: string;
  timestamp: number;
}

@Injectable({ providedIn: 'root' })
export class GlobalErrorHandler implements ErrorHandler {
  private readonly errorSubject = new BehaviorSubject<ErrorEvent | null>(null);
  readonly error$ = this.errorSubject.asObservable();

  handleError(error: unknown): void {
    const message = error instanceof Error ? error.message : String(error);
    const id = `err-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    this.errorSubject.next({ id, message, timestamp: Date.now() });

    console.error('[GlobalErrorHandler]', error);
  }

  clearError(): void {
    this.errorSubject.next(null);
  }
}
