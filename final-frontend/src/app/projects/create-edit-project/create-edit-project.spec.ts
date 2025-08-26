import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEditProject } from './create-edit-project';

describe('CreateEditProject', () => {
  let component: CreateEditProject;
  let fixture: ComponentFixture<CreateEditProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateEditProject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateEditProject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
