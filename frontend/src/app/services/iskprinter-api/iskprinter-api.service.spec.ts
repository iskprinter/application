import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IskprinterApiService } from './iskprinter-api.service';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('TradeRecommendationService', () => {
  let service: IskprinterApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(IskprinterApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
