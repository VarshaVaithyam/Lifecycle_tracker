import { TestBed } from '@angular/core/testing';

import { Lifecycle } from './lifecycle';

describe('Lifecycle', () => {
  let service: Lifecycle;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lifecycle);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
