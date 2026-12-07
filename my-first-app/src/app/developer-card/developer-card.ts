import { Component } from '@angular/core';

@Component({
  selector: 'app-developer-card',
  imports: [],
  templateUrl: './developer-card.html',
  styleUrl: './developer-card.css',
})
export class DeveloperCard {
  username = 'Олексій';
  role = 'Frontend Developer';
  avatarUrl = 'https://angular.dev';
  isLoggedIn = true;
  isOnline = true;

  toggleLogin(): void {
    this.isLoggedIn = !this.isLoggedIn;
  }
}
