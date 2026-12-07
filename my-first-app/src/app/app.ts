import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { UserProfile } from './user-profile/user-profile';
import { DeveloperCard } from './developer-card/developer-card';
import { DetailsToggle } from './details-toggle/details-toggle';
import { OrderTracker } from './order-tracker/order-tracker';
import { CustomCounter } from './custom-counter/custom-counter';
import { Highlight } from './highlight';
import { DigitsOnly } from './digits-only';

@Component({
  imports: [
    RouterOutlet,
    Navbar,
    UserProfile,
    DeveloperCard,
    DetailsToggle,
    OrderTracker,
    CustomCounter,
    Highlight,
    DigitsOnly,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-first-app');
  parentCount = signal(10);
  simpleCount = 5;
}