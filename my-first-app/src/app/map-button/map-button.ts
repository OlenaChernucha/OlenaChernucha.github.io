import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-map-button',
  imports: [],
  templateUrl: './map-button.html',
  styleUrl: './map-button.css',
})
export class MapButton {
  protected readonly showMap = signal(false);

  toggleMap(): void {
    this.showMap.update((value) => !value);
  }
}