import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectDirective } from './select';
import { DataSource } from './data-source';
import { MicrosyntaxExamples } from './microsyntax-examples/microsyntax-examples';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [CommonModule, SelectDirective, MicrosyntaxExamples],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly source = new DataSource();
}
