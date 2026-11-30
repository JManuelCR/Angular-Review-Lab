export enum TaskStatus {
    cancelled = "Cancelled",
    created = "Created",
    Done = "Finished",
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
export interface TaskList {
    add(task: Task): void;
    delete(id: number): void;
    get(): Task[];
    length: number;
    update(task: Task): void;
}
