import { Injectable } from '@angular/core';

export interface ValidationError {
  row: number;
  column: number;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

const VALID_BASES = new Set(['A', 'T', 'C', 'G']);

@Injectable({ providedIn: 'root' })
export class DnaValidatorService {
  validateMatrix(dna: string[]): ValidationResult {
    const errors: ValidationError[] = [];

    if (!dna || dna.length === 0) {
      return { valid: false, errors: [{ row: -1, column: -1, message: 'DNA matrix is empty' }] };
    }

    const size = dna.length;

    for (let r = 0; r < size; r++) {
      const row = dna[r];

      if (!row || row.length !== size) {
        errors.push({
          row: r,
          column: -1,
          message: `Row ${r + 1} must have exactly ${size} characters`,
        });
        continue;
      }

      for (let c = 0; c < size; c++) {
        const char = row[c]?.toUpperCase();
        if (!char || !VALID_BASES.has(char)) {
          errors.push({
            row: r,
            column: c,
            message: `Invalid base '${row[c]}' at row ${r + 1}, column ${c + 1}. Use A, T, C, or G`,
          });
        }
      }
    }

    return { valid: errors.length === 0, errors };
  }
}
