export enum TaskStatus {
    cancelled = "Cancelled",
    created = "Created",
    pending = "Pending",
    progress = "In progress",
    complete = "Completed"
}
export interface TaskAssignee {
    lastName: string;
    name: string;
    userId: string;
}
export interface Task {
    assigned?: TaskAssignee;
    creationDate: Date;
    deleteDate?: Date;
    deletedBy?: TaskAssignee;
    description: string;
    endDate?: Date;
    id: string;
    status: TaskStatus;
    title: string;
    updateDate?: Date;
}
export interface TaskListInterface {
    add(task: Task): void;
    remove(id: string): void;
    length: number;
    edit(task: Task): void;
    getTasksList():Task[];
    complete(task:Task): void;
}
