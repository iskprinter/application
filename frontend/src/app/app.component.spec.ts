import type { MockedObject } from "vitest";
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { AuthenticatorService } from './services/authenticator/authenticator.service';

@Component({
    selector: 'app-nav',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
class MockNavComponent { }

@Component({
    selector: 'app-notifier',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
class MockNotifierComponent { }

@Component({
    selector: 'app-sidenav',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
class MockSidenavComponent { }

describe('AppComponent', () => {

  let mockAuthenticatorService: MockedObject<AuthenticatorService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule
      ],
      declarations: [
        AppComponent,
        MockNavComponent,
        MockNotifierComponent,
        MockSidenavComponent,
      ],
      providers: [
        {
          provide: AuthenticatorService,
          useValue: {
            eveRequest: vi.fn().mockName("AuthenticatorService.eveRequest")
          }
        }
      ]
    }).compileComponents();

    mockAuthenticatorService = TestBed.inject(AuthenticatorService) as MockedObject<AuthenticatorService>;

  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the proper title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('ISK Printer');
  });

});
