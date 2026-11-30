import { Component, signal } from '@angular/core';
import { ActivitiesList } from '../templates/activities-list/activities-list';

@Component({
  imports: [ActivitiesList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('taller-angular');
}
