import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLazyLoad]',
  standalone: true
})
export class LazyLoadImageDirective {
  @Input() set appLazyLoad(src: string) {
    if (!src) return;

    const img = this.el.nativeElement as HTMLImageElement;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.renderer.setAttribute(img, 'src', src);
            observer.unobserve(img);
          }
        });
      });

      observer.observe(img);
    } else {
      // Fallback for browsers without IntersectionObserver
      this.renderer.setAttribute(img, 'src', src);
    }
  }

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}
}
