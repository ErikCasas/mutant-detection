import { Injectable } from '@angular/core';

export interface Sequence {
  type: 'horizontal' | 'vertical' | 'diagonal-right' | 'diagonal-left';
  base: string;
  cells: [number, number][];
}

export interface AnalysisResult {
  isMutant: boolean;
  sequences: Sequence[];
}

@Injectable({ providedIn: 'root' })
export class MutantDetectorService {
  analyze(dna: string[]): AnalysisResult {
    const sequences = this.findSequences(dna);
    return {
      isMutant: sequences.length > 1,
      sequences,
    };
  }

  isMutant(dna: string[]): boolean {
    const n = dna.length;
    let count = 0;

    for (let r = 0; r < n; r++) {
      const row = dna[r];
      for (let c = 0; c < n; c++) {
        const base = row[c];

        if (c + 3 < n) {
          if (row[c + 1] === base && row[c + 2] === base && row[c + 3] === base) {
            count++;
            if (count > 1) return true;
          }
        }

        if (r + 3 < n) {
          if (dna[r + 1][c] === base && dna[r + 2][c] === base && dna[r + 3][c] === base) {
            count++;
            if (count > 1) return true;
          }
        }

        if (r + 3 < n && c + 3 < n) {
          if (dna[r + 1][c + 1] === base && dna[r + 2][c + 2] === base && dna[r + 3][c + 3] === base) {
            count++;
            if (count > 1) return true;
          }
        }

        if (r + 3 < n && c - 3 >= 0) {
          if (dna[r + 1][c - 1] === base && dna[r + 2][c - 2] === base && dna[r + 3][c - 3] === base) {
            count++;
            if (count > 1) return true;
          }
        }
      }
    }

    return false;
  }

  private findSequences(dna: string[]): Sequence[] {
    const n = dna.length;
    const sequences: Sequence[] = [];
    const usedCells = new Set<string>();

    for (let r = 0; r < n; r++) {
      const row = dna[r];
      for (let c = 0; c < n; c++) {
        const base = row[c];

        if (c + 3 < n) {
          if (row[c + 1] === base && row[c + 2] === base && row[c + 3] === base) {
            const cells: [number, number][] = [
              [r, c], [r, c + 1], [r, c + 2], [r, c + 3],
            ];
            if (!this.isOverlapping(usedCells, cells)) {
              cells.forEach(([rr, cc]) => usedCells.add(`${rr},${cc}`));
              sequences.push({ type: 'horizontal', base, cells });
            }
          }
        }

        if (r + 3 < n) {
          if (dna[r + 1][c] === base && dna[r + 2][c] === base && dna[r + 3][c] === base) {
            const cells: [number, number][] = [
              [r, c], [r + 1, c], [r + 2, c], [r + 3, c],
            ];
            if (!this.isOverlapping(usedCells, cells)) {
              cells.forEach(([rr, cc]) => usedCells.add(`${rr},${cc}`));
              sequences.push({ type: 'vertical', base, cells });
            }
          }
        }

        if (r + 3 < n && c + 3 < n) {
          if (dna[r + 1][c + 1] === base && dna[r + 2][c + 2] === base && dna[r + 3][c + 3] === base) {
            const cells: [number, number][] = [
              [r, c], [r + 1, c + 1], [r + 2, c + 2], [r + 3, c + 3],
            ];
            if (!this.isOverlapping(usedCells, cells)) {
              cells.forEach(([rr, cc]) => usedCells.add(`${rr},${cc}`));
              sequences.push({ type: 'diagonal-right', base, cells });
            }
          }
        }

        if (r + 3 < n && c - 3 >= 0) {
          if (dna[r + 1][c - 1] === base && dna[r + 2][c - 2] === base && dna[r + 3][c - 3] === base) {
            const cells: [number, number][] = [
              [r, c], [r + 1, c - 1], [r + 2, c - 2], [r + 3, c - 3],
            ];
            if (!this.isOverlapping(usedCells, cells)) {
              cells.forEach(([rr, cc]) => usedCells.add(`${rr},${cc}`));
              sequences.push({ type: 'diagonal-left', base, cells });
            }
          }
        }
      }
    }

    return sequences;
  }

  private isOverlapping(used: Set<string>, cells: [number, number][]): boolean {
    return cells.some(([r, c]) => used.has(`${r},${c}`));
  }
}
