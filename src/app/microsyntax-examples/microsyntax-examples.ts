import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule, NgComponentOutlet } from '@angular/common';
import { MyDir } from '../my-dir';
import { ExampleComponentForOutlet } from './example-component-for-outlet';

@Component({
  selector: 'app-microsyntax-examples',
  standalone: true,
  imports: [CommonModule, MyDir, NgComponentOutlet, ExampleComponentForOutlet],
  template: `
    <h2>Microsyntax Examples</h2>

    <h3>*myDir (for-like)</h3>
    <div *myDir="let item of myItems; trackBy: myTrack; let i = index">
      Item: {{ item }}, Index: {{ i }}
    </div>

    <h3>*ngComponentOutlet</h3>
    <ng-container *ngComponentOutlet="componentClass; inputs: myInputs;"></ng-container>

    <h3>*myDir (if-like)</h3>
    <div *myDir="exp as value">Value: {{ value }}</div>
    <div *myDir="falseExp as value">Value should not appear: {{ value }}</div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MicrosyntaxExamples {
  myItems = [1, 2, 3];
  exp = 'This is the expression';
  falseExp = null;

  myTrack(index: number, item: any): number {
    return item;
  }

  get componentClass(): typeof ExampleComponentForOutlet {
    return ExampleComponentForOutlet;
  }

  get myInputs() {
    return { myInput: 'Hello from inputs!' };
  }
}
