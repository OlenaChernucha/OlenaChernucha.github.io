import { Component } from '@angular/core';

@Component({
  selector: 'app-details-toggle',
  imports: [],
  templateUrl: './details-toggle.html',
  styleUrl: './details-toggle.css',
})
export class DetailsToggle {
  showDetails = false;

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }
}