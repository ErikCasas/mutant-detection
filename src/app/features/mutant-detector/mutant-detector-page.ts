import { Component, signal, inject } from '@angular/core';
import { DnaMatrixInput } from './components/dna-matrix-input/dna-matrix-input';
import { AnalysisResultModal } from './components/analysis-result-modal/analysis-result-modal';
import { AnimatedContainer } from '../../components/animated-container/animated-container';
import { MutantDetectorService, type AnalysisResult } from '../../services/mutant-detector.service';
import { DnaValidatorService } from '../../services/dna-validator.service';

@Component({
  selector: 'app-mutant-detector-page',
  imports: [DnaMatrixInput, AnalysisResultModal, AnimatedContainer],
  templateUrl: './mutant-detector-page.html',
  styleUrl: './mutant-detector-page.css',
})
export class MutantDetectorPage {
  private readonly detectorService = inject(MutantDetectorService);
  private readonly validatorService = inject(DnaValidatorService);

  protected readonly matrixSize = signal(6);
  protected readonly sizeOptions = [4, 5, 6, 7, 8, 9, 10];

  protected readonly dnaInput = signal<string[]>([]);
  protected readonly errorCells = signal<Set<string>>(new Set());
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly isAnalyzing = signal(false);

  protected readonly analysisResult = signal<AnalysisResult | null>(null);
  protected readonly showResultModal = signal(false);
  protected readonly hasAnalyzed = signal(false);

  onDnaChange(dna: string[]): void {
    this.dnaInput.set(dna);
    this.errorCells.set(new Set());
    this.errorMessage.set(null);
    if (this.showResultModal()) {
      this.showResultModal.set(false);
      this.analysisResult.set(null);
    }
  }

  onSizeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.matrixSize.set(Number(select.value));
    this.resetState();
  }

  analyze(): void {
    const dna = this.dnaInput();
    const validation = this.validatorService.validateMatrix(dna);

    if (!validation.valid) {
      const cells = new Set<string>();
      for (const err of validation.errors) {
        if (err.row >= 0 && err.column >= 0) {
          cells.add(`${err.row},${err.column}`);
        }
      }
      this.errorCells.set(cells);
      this.errorMessage.set(validation.errors[0]?.message ?? 'Invalid DNA matrix');
      return;
    }

    this.isAnalyzing.set(true);
    this.errorCells.set(new Set());
    this.errorMessage.set(null);

    setTimeout(() => {
      const result = this.detectorService.analyze(dna);
      this.analysisResult.set(result);
      this.hasAnalyzed.set(true);
      this.isAnalyzing.set(false);
      this.showResultModal.set(true);
    }, 600);
  }

  closeResult(): void {
    this.showResultModal.set(false);
  }

  private resetState(): void {
    this.dnaInput.set([]);
    this.errorCells.set(new Set());
    this.errorMessage.set(null);
    this.analysisResult.set(null);
    this.showResultModal.set(false);
    this.hasAnalyzed.set(false);
    this.isAnalyzing.set(false);
  }
}
