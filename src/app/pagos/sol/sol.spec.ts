import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sol } from './sol';

describe('Sol', () => {
  let component: Sol;
  let fixture: ComponentFixture<Sol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sol]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sol);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
