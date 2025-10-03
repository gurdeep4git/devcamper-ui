import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditBootcampComponent } from './add-edit-bootcamp.component';

describe('AddEditBootcampComponent', () => {
  let component: AddEditBootcampComponent;
  let fixture: ComponentFixture<AddEditBootcampComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditBootcampComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddEditBootcampComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
