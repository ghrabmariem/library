import { Directive, Input, TemplateRef, ViewContainerRef, OnInit, OnDestroy } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[appShowError]',
  standalone: true
})
export class ShowErrorDirective implements OnInit, OnDestroy {
  @Input() appShowError: AbstractControl | null = null;
  @Input() errorType: string = 'required';

  private subscription?: Subscription;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  ngOnInit(): void {
    if (!this.appShowError) return;

    this.updateView();

    this.subscription = this.appShowError.statusChanges?.subscribe(() => {
      this.updateView();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  private updateView(): void {
    const shouldShow = this.shouldShowError();

    this.viewContainer.clear();
    if (shouldShow) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }

  private shouldShowError(): boolean {
    if (!this.appShowError) return false;
    return !!(
      this.appShowError.hasError(this.errorType) && 
      (this.appShowError.dirty || this.appShowError.touched)
    );
  }
}
