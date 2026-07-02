import { Component, input, computed } from '@angular/core';
import type { Sequence } from '../../../../services/mutant-detector.service';

@Component({
  selector: 'app-dna-sequence-grid',
  templateUrl: './dna-sequence-grid.html',
  styleUrl: './dna-sequence-grid.css',
})
export class DnaSequenceGrid {
  readonly dna = input<string[]>([]);
  readonly sequences = input<Sequence[]>([]);
  readonly showHighlight = input(false);

  protected readonly highlightedCells = computed(() => {
    const set = new Set<string>();
    for (const seq of this.sequences()) {
      for (const [r, c] of seq.cells) {
        set.add(`${r},${c}`);
      }
    }
    return set;
  });

  protected readonly rows = computed(() => Array.from({ length: this.dna().length }, (_, r) => r));
  protected readonly columns = computed(() => Array.from({ length: this.dna().length }, (_, c) => c));

  trackByIndex(index: number): number {
    return index;
  }

  protected getBaseColor(base: string | undefined): string {
    const vars: Record<string, string> = {
      A: 'var(--ctp-green)',
      T: 'var(--ctp-red)',
      C: 'var(--ctp-blue)',
      G: 'var(--ctp-yellow)',
    };
    return vars[base ?? ''] ?? 'var(--ctp-text)';
  }
}
