import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { ReadingStatus } from '../models/reading.model';

@Directive({
  selector: '[appHighlightStatus]',
  standalone: true
})
export class HighlightStatusDirective implements OnInit {
  @Input() appHighlightStatus: ReadingStatus = 'to-read';

  private colorMap: Record<ReadingStatus, { bg: string; border: string }> = {
    'to-read': { 
      bg: 'bg-blue-50', 
      border: 'border-l-4 border-blue-500' 
    },
    'reading': { 
      bg: 'bg-yellow-50', 
      border: 'border-l-4 border-yellow-500' 
    },
    'completed': { 
      bg: 'bg-green-50', 
      border: 'border-l-4 border-green-500' 
    },
    'abandoned': { 
      bg: 'bg-gray-50', 
      border: 'border-l-4 border-gray-400' 
    }
  };

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    const colors = this.colorMap[this.appHighlightStatus];
    if (!colors) return;

    const classes = `${colors.bg} ${colors.border} p-4 rounded`.split(' ');
    classes.forEach(cls => {
      this.renderer.addClass(this.el.nativeElement, cls);
    });
  }
}