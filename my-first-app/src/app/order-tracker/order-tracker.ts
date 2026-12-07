import { Component } from '@angular/core';

export type OrderStatus = 'pending' | 'shipping' | 'delivered' | 'cancelled';

@Component({
  selector: 'app-order-tracker',
  imports: [],
  templateUrl: './order-tracker.html',
  styleUrl: './order-tracker.css',
})
export class OrderTracker {
  orderStatus: OrderStatus = 'pending';

  readonly statuses: { value: OrderStatus; label: string }[] = [
    { value: 'pending', label: 'Очікує підтвердження' },
    { value: 'shipping', label: 'В дорозі' },
    { value: 'delivered', label: 'Доставлено' },
    { value: 'cancelled', label: 'Скасовано' },
  ];

  setStatus(status: OrderStatus): void {
    this.orderStatus = status;
  }
}