import { Component, input, output, computed } from '@angular/core';
import { DnaSequenceGrid } from '../dna-sequence-grid/dna-sequence-grid';
import type { Sequence } from '../../../../services/mutant-detector.service';

@Component({
  selector: 'app-analysis-result-modal',
  imports: [DnaSequenceGrid],
  templateUrl: './analysis-result-modal.html',
  styleUrl: './analysis-result-modal.css',
})
export class AnalysisResultModal {
  readonly result = input<boolean | null>(null);
  readonly dna = input<string[]>([]);
  readonly sequences = input<Sequence[]>([]);
  readonly open = input(false);
  readonly dismiss = output<void>();

  protected readonly isMutant = computed(() => this.result() === true);
  protected readonly isHuman = computed(() => this.result() === false);

  close(): void {
    this.dismiss.emit();
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('overlay')) {
      this.close();
    }
  }

  protected getBaseColor(base: string): string {
    const vars: Record<string, string> = {
      A: 'var(--ctp-green)',
      T: 'var(--ctp-red)',
      C: 'var(--ctp-blue)',
      G: 'var(--ctp-yellow)',
    };
    return vars[base] ?? 'var(--ctp-text)';
  }
}
