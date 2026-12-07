import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDigitsOnly]',
})
export class DigitsOnly {
  constructor(
    private el: ElementRef<HTMLInputElement>,
    private renderer: Renderer2,
  ) {}

  @HostListener('input')
  onInput(): void {
    const inputEl = this.el.nativeElement;
    const digitsOnlyValue = inputEl.value.replace(/\D/g, '');

    if (inputEl.value !== digitsOnlyValue) {
      this.renderer.setProperty(inputEl, 'value', digitsOnlyValue);
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}