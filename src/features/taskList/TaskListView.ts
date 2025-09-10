import type { Task } from "./types";

export class TaskListView {
  private input: HTMLInputElement;
  private list: HTMLUListElement;
  private form: HTMLFormElement;

  constructor() {
    this.form = document.getElementById("task-form") as HTMLFormElement;
    this.input = document.getElementById("task-input") as HTMLInputElement;
    this.list = document.getElementById("task-list") as HTMLUListElement;
  }

  render(tasks: Task[]) {
    this.list.innerHTML = "";

    tasks.forEach((task) => this.createTask(task));
  }

  bindAdd(handler: (title: string) => void) {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();

      const inputValue = this.input.value.trim();

      if (inputValue) {
        handler(inputValue);

        this.input.value = "";
      }
    });
  }

  bindRemove(handler: (id: number) => void) {
    this.list.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;

      const btn = target.closest("button.remove-btn") as HTMLElement;

      if (btn) {
        handler(Number(btn.dataset.id));
      }
    });
  }

  bindToggle(handler: (id: number) => void) {
    this.list.addEventListener("click", (e) => {
      const span = (e.target as HTMLElement).closest("span.task-title");
      if (span) {
        handler(Number(span.parentElement?.dataset.id));
      }
    });
  }

  private createTask(task: Task) {
    const li = document.createElement("li");
    li.classList.add("task-item");
    li.dataset.id = String(task.id);

    const title = document.createElement("span");
    title.textContent = task.title;
    title.classList.add("task-title");

    if (task.completed) {
      title.classList.add("completed");
    }

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "✕";
    removeBtn.classList.add("remove-btn");
    removeBtn.dataset.id = String(task.id);

    li.append(title, removeBtn);
    this.list.appendChild(li);
  }
}
