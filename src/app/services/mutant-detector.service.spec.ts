import { TestBed } from '@angular/core/testing';
import { MutantDetectorService } from './mutant-detector.service';

describe('MutantDetectorService', () => {
  let service: MutantDetectorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MutantDetectorService);
  });

  it('should detect mutant with 2 horizontal sequences', () => {
    const dna = ['AAAAGGGG', 'TTTTCCCC', 'AAAAAAAA', 'GGGGTTTT', 'AAAACCCC', 'TTTTGGGG', 'CCCCAAAA', 'GGGGTTTT'];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('should detect mutant with 2 vertical sequences', () => {
    const dna = ['ATCGATCG', 'ATCGATCG', 'ATCGATCG', 'ATCGATCG', 'GCTAGCTA', 'GCTAGCTA', 'GCTAGCTA', 'GCTAGCTA'];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('should detect mutant with diagonal-right sequences', () => {
    const dna = [
      'GATCGATCG',
      'TGATCGATC',
      'TTGATCGAT',
      'ATTGATCGA',
      'CATTGATCG',
      'CCATTGATC',
      'GCCATTGAT',
      'GGCCATTGA',
    ];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('should return false for human with no sequences', () => {
    const dna = ['ATCG', 'TCGA', 'GATC', 'CGTA'];
    expect(service.isMutant(dna)).toBe(false);
  });

  it('should return false for human with only 1 sequence', () => {
    const dna = ['AAAA', 'TCGA', 'GATC', 'CGTA'];
    expect(service.isMutant(dna)).toBe(false);
  });

  it('should detect mutant with the example case', () => {
    const dna = ['ATGCGA', 'CAGTGC', 'TTATGT', 'AGAAGG', 'CCCCTA', 'TCACTG'];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('should detect mutant with diagonal-left and horizontal mixed', () => {
    const dna = [
      'TCGACT',
      'ATCGAC',
      'GATCGA',
      'GGATCG',
      'TGGATC',
      'GTGGAT',
    ];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('should return analysis result with sequences for mutant', () => {
    const dna = ['AAAAGGGG', 'TTTTCCCC', 'AAAAAAAA', 'GGGGTTTT', 'AAAACCCC', 'TTTTGGGG', 'CCCCAAAA', 'GGGGTTTT'];
    const result = service.analyze(dna);
    expect(result.isMutant).toBe(true);
    expect(result.sequences.length).toBeGreaterThan(0);
    expect(result.sequences[0].cells.length).toBe(4);
  });

  it('should return analysis result with zero sequences for human', () => {
    const dna = ['ATCG', 'TCGA', 'GATC', 'CGTA'];
    const result = service.analyze(dna);
    expect(result.isMutant).toBe(false);
    expect(result.sequences.length).toBe(0);
  });

  it('should detect mutant with 2 diagonal sequences creating X pattern', () => {
    const dna = ['ATCG', 'TAGC', 'CGAT', 'GCTA'];
    expect(service.isMutant(dna)).toBe(true);
  });
});
