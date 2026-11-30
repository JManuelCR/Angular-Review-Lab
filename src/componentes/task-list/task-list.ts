import { Component, inject } from '@angular/core';
import { TaskItem } from '../task-item/task-item';
import { TaskListService } from '../../services/taskListService/task-list-service';
import { Task } from '../../interfaces/servicesInterfaces';

@Component({
  imports: [TaskItem],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList implements TaskList {
  private readonly taskListService = inject(TaskListService);

  get tasks() {
    return this.taskListService.list;
  }

  onComplete(task: Task) {
    this.taskListService.complete(task);
  }
  onDelete(id: string) {
    this.taskListService.remove(id);
  }
  onUpdate(task: Task) {
    this.taskListService.edit(task);
  }
}
