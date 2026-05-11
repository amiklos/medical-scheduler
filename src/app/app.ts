import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TemplateForm } from './components/template-form/template-form';

@Component({
  selector: 'app-root',
  imports: [ RouterLink, RouterOutlet, TemplateForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-forms');
}

