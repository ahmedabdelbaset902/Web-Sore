import { TestBed } from '@angular/core/testing';

import { StaticPrd } from './static-prd';

describe('StaticPrd', () => {
  let service: StaticPrd;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaticPrd);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
