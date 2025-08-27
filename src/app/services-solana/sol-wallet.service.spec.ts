import { TestBed } from '@angular/core/testing';

import { SolWalletService } from './sol-wallet.service';

describe('SolWalletService', () => {
  let service: SolWalletService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SolWalletService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
