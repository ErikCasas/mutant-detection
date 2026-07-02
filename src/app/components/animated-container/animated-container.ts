import { Component, input } from '@angular/core';

export type AnimationType = 'fade' | 'slide' | 'scale';

@Component({
  selector: 'app-animated-container',
  templateUrl: './animated-container.html',
  styleUrl: './animated-container.css',
})
export class AnimatedContainer {
  readonly animation = input<AnimationType>('fade');
  readonly delayMs = input(0);
}
