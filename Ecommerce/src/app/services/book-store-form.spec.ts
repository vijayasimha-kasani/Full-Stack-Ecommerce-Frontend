import { TestBed } from '@angular/core/testing';

import { BookStoreForm } from './book-store-form';

describe('BookStoreForm', () => {
  let service: BookStoreForm;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookStoreForm);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
