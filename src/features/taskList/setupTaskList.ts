import { TaskModel } from "./TaskModel";
import { TaskListController } from "./TaskListController";
import { TaskListView } from "./TaskListView";

export function setupTaskList() {
  const taskModel = new TaskModel();
  const taskListView = new TaskListView();

  taskModel.subscribe((tasks) => taskListView.render(tasks));

  new TaskListController(taskModel, taskListView);
}
