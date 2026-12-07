import { Component, model } from '@angular/core';

@Component({
  selector: 'app-custom-counter',
  imports: [],
  template: `
    <div class="counter-box">
      <p>Поточне значення: {{ count() }}</p>
      <button type="button" (click)="increment()">Збільшити (+1)</button>
    </div>
  `,
  styles: `
    .counter-box {
      margin: 12px 0;
      padding: 12px 16px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      background-color: #f8fafc;
    }

    button {
      padding: 6px 14px;
      border: none;
      border-radius: 6px;
      background-color: #1976d2;
      color: #ffffff;
      cursor: pointer;
    }
  `,
})
export class CustomCounter {
  // вхідне значення за замовчуванням 0
  count = model<number>(0);

  increment(): void {
    //  автоматичні зміни
    this.count.update((value) => value + 1);
  }
}