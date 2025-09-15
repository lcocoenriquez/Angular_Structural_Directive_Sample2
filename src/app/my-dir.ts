import { Directive, Input, OnChanges, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[myDir]',
  standalone: true,
})
export class MyDir<T> implements OnChanges {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
  ) {}

  @Input() myDirOf: T[] | undefined | null;
  @Input() myDirTrackBy?: (index: number, item: T) => any; // This is now correctly optional
  @Input() myDir: any;

  ngOnChanges(changes: SimpleChanges) {
    // This logic handles both the 'for-like' and 'if-like' syntaxes
    if (changes['myDirOf'] || (this.myDirOf && !changes['myDir'])) {
      // Handle *ngFor-like syntax: *myDir="let item of items"
      this.viewContainer.clear();
      if (this.myDirOf) {
        this.myDirOf.forEach((item, index) => {
          this.viewContainer.createEmbeddedView(this.templateRef, {
            $implicit: item,
            index: index,
          });
        });
      }
    } else {
      // Handle *ngIf-like syntax: *myDir="condition as value"
      if (this.myDir && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef, { $implicit: this.myDir, value: this.myDir });
        this.hasView = true;
      } else if (!this.myDir && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    }
  }

  static ngTemplateContextGuard<T>(dir: MyDir<T>, ctx: any): ctx is any {
    return true;
  }
}
