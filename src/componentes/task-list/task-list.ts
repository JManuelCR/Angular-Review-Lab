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
export class TaskList {
  private readonly taskListService = inject(TaskListService);

  get tasks() {
    return this.taskListService.getTasksList();
  }

  onComplete(task: Task) {
    this.taskListService.complete(task);
  }
  onRemove(id: string) {
    this.taskListService.remove(id);
  }
  onUpdate(task: Task) {
    this.taskListService.edit(task);
  }
}
