import { Directive, ElementRef, Input, OnInit, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appRatingStars]',
  standalone: true
})
export class RatingStarsDirective implements OnInit {
  @Input() appRatingStars: number = 0;
  @Input() interactive: boolean = false;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.renderStars();
  }

  private renderStars(): void {
    const rating = Math.round(this.appRatingStars * 2) / 2; // Arrondir à 0.5
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      const star = this.renderer.createElement('span');
      this.renderer.addClass(star, 'inline-block');
      this.renderer.addClass(star, 'text-xl');
      
      if (i <= rating) {
        this.renderer.setProperty(star, 'innerHTML', '⭐');
      } else if (i - 0.5 === rating) {
        this.renderer.setProperty(star, 'innerHTML', '⭐');
        this.renderer.setStyle(star, 'opacity', '0.5');
      } else {
        this.renderer.setProperty(star, 'innerHTML', '☆');
        this.renderer.addClass(star, 'text-gray-400');
      }

      if (this.interactive) {
        this.renderer.addClass(star, 'cursor-pointer');
        this.renderer.addClass(star, 'hover:scale-110');
        this.renderer.addClass(star, 'transition-transform');
      }

      stars.push(star);
    }

    stars.forEach(star => {
      this.renderer.appendChild(this.el.nativeElement, star);
    });
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (this.interactive) {
      this.renderer.addClass(this.el.nativeElement, 'scale-105');
    }
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.interactive) {
      this.renderer.removeClass(this.el.nativeElement, 'scale-105');
    }
  }
}