import { TaskModel } from "./TaskModel";
import { TaskListPresenter } from "./TaskListPresenter";
import { TaskListView } from "./TaskListView";
import { LocalStorageTaskRepository } from "./repositories/LocalStorageTaskRepository";

export function setupTaskList() {
  const taskModel = new TaskModel(new LocalStorageTaskRepository());

  const taskListPresenter = new TaskListPresenter(taskModel);

  const taskListView = new TaskListView(taskListPresenter);

  taskModel.subscribe((tasks) => taskListView.render(tasks));
}
