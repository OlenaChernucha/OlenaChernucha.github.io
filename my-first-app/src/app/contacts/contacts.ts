import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MapButton } from '../map-button/map-button';

@Component({
  selector: 'app-contacts',
  imports: [FormsModule, MapButton],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {
  model = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  protected readonly submitted = signal(false);

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.submitted.set(true);
    form.resetForm();
  }
}