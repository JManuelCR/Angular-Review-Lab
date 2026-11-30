import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { Task } from '../../interfaces/servicesInterfaces';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'tr[app-task-item]',
  styleUrl: './task-item.css',
  templateUrl: './task-item.html',
})
export class TaskItem {
  @Input() item: Task | null = null;
  @Output() complete = new EventEmitter<Task>();
  @Output() remove = new EventEmitter<string>();
  @Output() edit = new EventEmitter<Task>();

}
