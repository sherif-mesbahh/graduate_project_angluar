import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: true,
  imports: [NgFor]
})
export class FooterComponent {
  currentYear = 2018;

  categoryItems = [
    'Animation',
    'Interactive Design',
    'Architecture',
    'Miscellaneous',
    'Graphic Design',
    'Photography',
    'Illustration',
    'Product Design'
  ];

  informationItems = [
    'about',
    'contact',
    'terms'
  ];

  socialItems = [
    'instagram',
    'facebook',
    'twitter'
  ];

  templateItems = [
    'Image License Info',
    'Powered by Webflow'
  ];

  handleNewsletterSubmit(event: Event) {
    event.preventDefault();
    const formElement = event.target as HTMLFormElement;
    const emailField = formElement.querySelector('input[type="email"]') as HTMLInputElement;

    if (emailField && emailField.value) {
      console.log('Newsletter subscription:', emailField.value);
      emailField.value = '';
    }
  }
}
