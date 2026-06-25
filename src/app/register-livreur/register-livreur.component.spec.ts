import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterLivreurComponent } from './register-livreur.component';

describe('RegisterLivreurComponent', () => {
  let component: RegisterLivreurComponent;
  let fixture: ComponentFixture<RegisterLivreurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegisterLivreurComponent]
    });
    fixture = TestBed.createComponent(RegisterLivreurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
