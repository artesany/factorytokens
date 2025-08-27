import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nuevos } from './nuevos';

describe('Nuevos', () => {
  let component: Nuevos;
  let fixture: ComponentFixture<Nuevos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nuevos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nuevos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
