import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightCard]',
  standalone: true,
})

// HighlightCard directive
// This directive changes the background color of the element
// when the mouse hovers over it and resets it when the mouse leaves

export class HighlightCard implements OnChanges {
  @Input() externalColor: string = 'black'
  @Input() defultColor: string = 'white'
  // ElementRef gives access to the DOM element
  constructor(private ele: ElementRef) {


  }

  ngOnChanges() {
    // Set default background color to gray when the element is created
    this.ele.nativeElement.style.backgroundColor = this.defultColor;
  }



  // Triggered when the mouse pointer enters the element
  @HostListener('mouseover')
  over() {
    // Change background color on hover
    this.ele.nativeElement.style.backgroundColor = this.externalColor;
  }

  // Triggered when the mouse pointer leaves the element
  @HostListener('mouseout')
  out() {
    // Reset background color when mouse leaves
    this.ele.nativeElement.style.backgroundColor = this.defultColor;
  }
}



