import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-example-component-for-outlet',
  template: '<div>Example Component with input: {{ myInput() }}</div>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class ExampleComponentForOutlet {
  myInput = input('default value');
}
