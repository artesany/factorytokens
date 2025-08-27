import { TestBed } from '@angular/core/testing';

import { SolTransactionsService } from './sol-transactions.service';

describe('SolTransactionsService', () => {
  let service: SolTransactionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SolTransactionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
