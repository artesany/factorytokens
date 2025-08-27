import { TestBed } from '@angular/core/testing';

import { SolanaPagosService } from './solana-pagos.service';

describe('SolanaPagosService', () => {
  let service: SolanaPagosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SolanaPagosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
