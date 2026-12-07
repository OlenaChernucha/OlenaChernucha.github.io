import { Component } from '@angular/core';
import { MapButton } from '../map-button/map-button';

@Component({
  selector: 'app-about',
  imports: [MapButton],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly companyName = 'NovaWeb Studio';
  readonly description =
    'Ми створюємо сучасні вебзастосунки, допомагаємо бізнесу автоматизувати процеси та розвиваємо цифрові продукти.';
}