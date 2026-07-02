import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-toast',
  templateUrl: './error-toast.html',
  styleUrl: './error-toast.css',
})
export class ErrorToast {
  readonly message = input('');
  readonly visible = input(false);
  readonly dismiss = output<void>();

  onDismiss(): void {
    this.dismiss.emit();
  }
}
