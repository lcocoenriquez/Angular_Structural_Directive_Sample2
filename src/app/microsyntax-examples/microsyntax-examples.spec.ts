import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MicrosyntaxExamples } from './microsyntax-examples';

describe('MicrosyntaxExamples', () => {
  let component: MicrosyntaxExamples;
  let fixture: ComponentFixture<MicrosyntaxExamples>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MicrosyntaxExamples]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MicrosyntaxExamples);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
