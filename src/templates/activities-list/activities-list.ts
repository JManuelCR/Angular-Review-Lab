import { Component, inject } from '@angular/core';
import { TaskList } from '../../componentes/task-list/task-list';

@Component({
  imports: [
    TaskList
  ],
  selector: 'app-activities-list',
  styleUrl: './activities-list.css',
  templateUrl: './activities-list.html',
})
export class ActivitiesList {

  
}
