import { Component, input } from '@angular/core';

@Component({
  selector: 'app-result-badge',
  templateUrl: './result-badge.html',
  styleUrl: './result-badge.css',
})
export class ResultBadge {
  readonly result = input<boolean | null>(null);
  readonly sequenceCount = input(0);
  readonly animate = input(true);
}
