import type { Task } from "./types";
import { Observable } from "../../shared/Observable";

export class TaskModel extends Observable<Task[]> {
  private tasks: Task[] = [];
  private idCounter = 1;

  getTasks() {
    return this.tasks;
  }

  addTask(title: string) {
    const task: Task = {
      id: this.idCounter++,
      title,
      completed: false,
    };
    this.tasks.push(task);

    this.notify(this.tasks);
  }

  removeTask(id: number) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.notify(this.tasks);
  }

  toggleTask(id: number) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }

    this.notify(this.tasks);
  }
}
