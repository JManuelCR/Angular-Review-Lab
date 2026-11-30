import { Service } from '@angular/core';
import { Task, TaskListInterface, TaskStatus } from '../../interfaces/servicesInterfaces';

@Service()
export class TaskListService implements TaskListInterface{
  get(): Task[] {
      throw new Error('Method not implemented.');
  }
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
    this.tasksList = [...this.tasksList, task];
  }

  get list(): Task[] {
    return this.tasksList;
  }
  get length():number {
    return this.tasksList.length
  }

  edit(task: Task): void {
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
