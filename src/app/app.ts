import { Component, inject, signal, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { ErrorToast } from './components/error-toast/error-toast';
import { GlobalErrorHandler } from './services/global-error-handler.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ErrorToast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnDestroy {
  private readonly errorHandler = inject(GlobalErrorHandler);
  private readonly destroy$ = new Subject<void>();

  protected readonly errorMessage = signal('');
  protected readonly showError = signal(false);

  private autoDismissTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.errorHandler.error$
      .pipe(takeUntil(this.destroy$))
      .subscribe((error) => {
        if (error) {
          this.errorMessage.set(error.message);
          this.showError.set(true);

          if (this.autoDismissTimeout) {
            clearTimeout(this.autoDismissTimeout);
          }

          this.autoDismissTimeout = setTimeout(() => {
            this.dismissError();
          }, 5000);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.autoDismissTimeout) {
      clearTimeout(this.autoDismissTimeout);
    }
  }

  dismissError(): void {
    this.showError.set(false);
    this.errorHandler.clearError();
    if (this.autoDismissTimeout) {
      clearTimeout(this.autoDismissTimeout);
      this.autoDismissTimeout = null;
    }
  }
}
