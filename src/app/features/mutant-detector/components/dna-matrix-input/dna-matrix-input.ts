import { Component, input, output, model, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dna-matrix-input',
  imports: [FormsModule],
  templateUrl: './dna-matrix-input.html',
  styleUrl: './dna-matrix-input.css',
})
export class DnaMatrixInput {
  readonly matrixSize = input(6);
  readonly dnaChange = output<string[]>();
  readonly errorCells = input<Set<string>>(new Set());

  protected readonly rows = computed(() => Array.from({ length: this.matrixSize() }, (_, i) => i));
  protected readonly columns = computed(() => Array.from({ length: this.matrixSize() }, (_, j) => j));

  protected cells: string[][] = [];
  protected cellKeys: string[][] = [];

  constructor() {
    this.resetMatrix();
  }

  onMatrixSizeChange(): void {
    this.resetMatrix();
    this.emitDna();
  }

  onCellInput(row: number, col: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.toUpperCase();
    value = value.replace(/[^ATCG]/g, '');
    if (value.length > 1) {
      value = value.charAt(value.length - 1);
    }
    this.cells[row][col] = value;
    input.value = value;

    if (value && col + 1 < this.matrixSize()) {
      const nextInput = document.querySelector<HTMLInputElement>(
        `[data-row="${row}"][data-col="${col + 1}"]`
      );
      nextInput?.focus();
    }

    this.emitDna();
  }

  onKeyDown(row: number, col: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.cells[row][col] && col > 0) {
      const prevInput = document.querySelector<HTMLInputElement>(
        `[data-row="${row}"][data-col="${col - 1}"]`
      );
      prevInput?.focus();
    }
  }

  isErrorCell(row: number, col: number): boolean {
    return this.errorCells().has(`${row},${col}`);
  }

  trackByIndex(index: number): number {
    return index;
  }

  private resetMatrix(): void {
    const size = this.matrixSize();
    this.cells = Array.from({ length: size }, () => Array(size).fill(''));
    this.cellKeys = Array.from({ length: size }, (_, r) =>
      Array.from({ length: size }, (_, c) => `cell-${r}-${c}`)
    );
  }

  private emitDna(): void {
    const dna = this.cells.map(row => row.join(''));
    this.dnaChange.emit(dna);
  }
}
