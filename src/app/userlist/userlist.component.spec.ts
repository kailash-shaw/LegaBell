import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatenewroleComponent } from './createnewrole.component';

describe('CreatenewroleComponent', () => {
  let component: CreatenewroleComponent;
  let fixture: ComponentFixture<CreatenewroleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreatenewroleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatenewroleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
