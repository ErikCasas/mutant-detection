import { TestBed } from '@angular/core/testing';
import { DnaValidatorService } from './dna-validator.service';

describe('DnaValidatorService', () => {
  let service: DnaValidatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DnaValidatorService);
  });

  it('should validate a correct NxN matrix', () => {
    const dna = ['ATCG', 'TAGC', 'CGAT', 'GCTA'];
    const result = service.validateMatrix(dna);
    expect(result.valid).toBe(true);
    expect(result.errors.length).toBe(0);
  });

  it('should reject empty array', () => {
    const result = service.validateMatrix([]);
    expect(result.valid).toBe(false);
  });

  it('should reject rows with wrong length', () => {
    const dna = ['ATC', 'TAGC', 'CGAT', 'GCTA'];
    const result = service.validateMatrix(dna);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBe(1);
    expect(result.errors[0].message).toContain('must have exactly');
  });

  it('should reject invalid characters', () => {
    const dna = ['ATXG', 'TAGC', 'CGAT', 'GCTA'];
    const result = service.validateMatrix(dna);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBe(1);
    expect(result.errors[0].message).toContain('Invalid base');
  });

  it('should collect multiple errors', () => {
    const dna = ['ATXG', 'TAZC', 'CGAT', 'GCTA'];
    const result = service.validateMatrix(dna);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBe(2);
  });
});
