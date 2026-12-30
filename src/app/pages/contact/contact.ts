import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  name = '';
  email = '';
  message = '';
  submitted = false;

  submitForm() {
    if (this.name.trim() && this.email.trim() && this.message.trim()) {
      this.submitted = true;
    }
  }
}
