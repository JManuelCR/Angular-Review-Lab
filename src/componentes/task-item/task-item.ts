import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChange,
} from '@angular/core';
import { Task, TaskStatus } from '../../interfaces/servicesInterfaces';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  imports: [DatePipe, NgClass],
  selector: 'tr[app-task-item]',
  styleUrl: './task-item.css',
  templateUrl: './task-item.html',
})
export class TaskItem {
  constructor() {}
  @Input() item: Task | null = null;
  @Output() complete = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() update = new EventEmitter<Task>();

}
