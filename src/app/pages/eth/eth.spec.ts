import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Eth } from './eth';

describe('Eth', () => {
  let component: Eth;
  let fixture: ComponentFixture<Eth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eth]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Eth);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
