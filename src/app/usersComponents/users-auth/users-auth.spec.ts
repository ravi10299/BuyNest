import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersAuth } from './users-auth';

describe('UsersAuth', () => {
  let component: UsersAuth;
  let fixture: ComponentFixture<UsersAuth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersAuth],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersAuth);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
