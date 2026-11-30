import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ActivitiesList } from '../templates/activities-list/activities-list';

@Component({
  imports: [RouterOutlet,
    ActivitiesList
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('taller-angular');
}
