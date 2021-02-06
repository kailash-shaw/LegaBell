import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GvsuLoginComponent } from './gvsu-login.component';

describe('GvsuLoginComponent', () => {
  let component: GvsuLoginComponent;
  let fixture: ComponentFixture<GvsuLoginComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GvsuLoginComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GvsuLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
