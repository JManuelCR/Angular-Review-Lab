import { Service } from '@angular/core';
import { Task, TaskList, TaskStatus } from '../../interfaces/servicesInterfaces';

@Service()
export class TaskListService {
  protected tasksList: Task[] = [
    {
        description: "first task",
        creationDate: new Date(),
        id:crypto.randomUUID(),
        status: TaskStatus.created,
        title: "First task",
        assigned:{
            lastName: "Aquino",
            name: "Julio",
            userId: crypto.randomUUID()
        }
    },
    {
        description: "second task",
        creationDate: new Date(),
        id:crypto.randomUUID(),
        status: TaskStatus.created,
        title: "second task",
        assigned:{
            lastName: "Guerrero",
            name: "Oscar",
            userId: crypto.randomUUID()
        }
    },
  ];
  add(task: Task): void {
    this.tasksList.push(task);
  }

  get list(): Task[] {
    return this.tasksList;
  }

  update(task: Task): void {
    debugger
    this.tasksList = this.tasksList.map(t => 
        t.id === task.id  ? task : t
    )
  }
  delete(taskId: string): void {
    this.tasksList = this.tasksList.filter(t => t.id !== taskId);
  }
  complete(task: Task): void {
    this.tasksList = this.tasksList.map(t => 
        t.id === task.id ? {...t, status: TaskStatus.complete} : t
    )
  }
}
