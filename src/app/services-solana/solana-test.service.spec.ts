import { TestBed } from '@angular/core/testing';

import { SolanaTestService } from './solana-test.service';

describe('SolanaTestService', () => {
  let service: SolanaTestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SolanaTestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
