import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Annoucements } from './announcements';

describe('Annoucements', () => {
  let component: Annoucements;
  let fixture: ComponentFixture<Annoucements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Annoucements]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Annoucements);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
