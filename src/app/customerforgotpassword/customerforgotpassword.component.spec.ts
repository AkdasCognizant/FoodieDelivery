import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerforgotpasswordComponent } from './customerforgotpassword.component';

describe('CustomerforgotpasswordComponent', () => {
  let component: CustomerforgotpasswordComponent;
  let fixture: ComponentFixture<CustomerforgotpasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerforgotpasswordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerforgotpasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
