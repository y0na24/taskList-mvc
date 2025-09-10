import type { TaskListView } from "./TaskListView";
import type { TaskModel } from "./TaskModel";

export class TaskListController {
  constructor(
    private model: TaskModel,
    private view: TaskListView,
  ) {
    this.view.bindAdd(this.handleAdd);
    this.view.bindRemove(this.handleRemove);
    this.view.bindToggle(this.handleToggle);
  }

  private handleAdd = (title: string) => {
    this.model.addTask(title);
  };

  private handleRemove = (id: number) => {
    this.model.removeTask(id);
  };

  private handleToggle = (id: number) => {
    this.model.toggleTask(id);
  };
}
