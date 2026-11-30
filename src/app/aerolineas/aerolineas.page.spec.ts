import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { AerolineasPage } from './aerolineas.page';

describe('AerolineasPage', () => {
  let component: AerolineasPage;
  let fixture: ComponentFixture<AerolineasPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(AerolineasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
