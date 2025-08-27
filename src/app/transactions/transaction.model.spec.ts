import { TestBed } from '@angular/core/testing';

import { TransactionModel } from './transaction.model';

describe('TransactionModel', () => {
  let service: TransactionModel;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionModel);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
