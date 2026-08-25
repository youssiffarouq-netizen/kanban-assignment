// TS = JS + data types + some more features
// TS is a dev tool

(function () {
  const modal = document.getElementById("taskModal");
  const triggerModalBtn = document.getElementById("triggerModal");
  triggerModalBtn?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    modal?.classList.add("flex");
  });
  const exitbutton = document.getElementById("exitbutton");
  exitbutton?.addEventListener("click", () => {
    modal?.classList.remove("flex");
    modal?.classList.add("hidden");
  });
  const cancel = document.getElementById("cancelBtn");
  cancel?.addEventListener("click", () => {
    modal?.classList.remove("flex");
    modal?.classList.add("hidden");
  });

  const taskName = document.getElementById("taskInput") as HTMLInputElement;
  const priority = document.getElementById(
    "PriorityInput",
  ) as HTMLSelectElement;
  const date = document.getElementById("dateInput") as HTMLInputElement;
  const description = document.getElementById(
    "descInput",
  ) as HTMLTextAreaElement;
  const submit = document.getElementById("submitBtn");
  const update = document.getElementById("updateBtn");

  type Status = "todo" | "inProgress" | "completed";

  interface Task {
    name: string;
    priority: string;
    date: string;
    description: string;
    createdAt: number;
    status: Status;
  }

  const taskList: Task[] = JSON.parse(localStorage.getItem("Tasks") || "[]");
  showTasks();

  function addTask(): boolean {
    taskName.classList.remove("border-red-500", "ring-2", "ring-red-500/20");
    date.classList.remove("border-red-500", "ring-2", "ring-red-500/20");
    document.getElementById("nameError")?.classList.add("hidden");
    document.getElementById("dateError")?.classList.add("hidden");

    let hasError = false;

    if (!isValidTaskName(taskName.value)) {
      taskName.classList.add("border-red-500", "ring-2", "ring-red-500/20");
      document.getElementById("nameError")?.classList.remove("hidden");
      hasError = true;
    }

    if (isPastDate(date.value)) {
      date.classList.add("border-red-500", "ring-2", "ring-red-500/20");
      document.getElementById("dateError")?.classList.remove("hidden");
      hasError = true;
    }

    if (hasError) return false;

    let newTask: Task = {
      name: taskName.value,
      priority: priority.value,
      date: date.value,
      description: description.value,
      createdAt: Date.now(),
      status: "todo",
    };
    taskList.push(newTask);
    showTasks();
    localStorage.setItem("Tasks", JSON.stringify(taskList));
    clearForm();

    return true;
  }

  function clearForm() {
    taskName.value = "";
    priority.value = "Medium";
    date.value = "";
    description.value = "";
  }

  function showPriority(priority: string): string {
    if (priority == "Low") {
      return `<span
        class="my-4 justify-start items-center flex gap-3.5 bg-blue-100/30 text-blue-600 w-fit py-1.5 px-2.5 rounded-[20px] "><i
        class="fa-solid fa-circle text-[5px]"></i>
        <p class="text-[12px]">low</p>
        </span>`;
    }
    if (priority == "Medium") {
      return `<span
        class=" my-4 flex justify-start items-center gap-3.5 bg-amber-100/30 text-amber-600 w-fit py-1.5 px-2.5 rounded-[20px] "><i
        class="fa-solid fa-circle text-[5px]"></i>
        <p class="text-[12px]">medium</p>
        </span>`;
    }
    return `<span
        class=" my-4 flex justify-start items-center gap-3.5 bg-red-100/30 text-red-600 w-fit py-1.5 px-2.5 rounded-[20px] "><i
        class="fa-solid fa-circle text-[5px]"></i>
        <p class="text-[12px]">high</p>
        </span>`;
  }

  function showTime(timestamp: number): string {
    const now = Date.now();
    const secondsAgo = Math.floor((now - timestamp) / 1000);

    if (secondsAgo < 60) {
      return "Just now";
    }

    const minutesAgo = Math.floor(secondsAgo / 60);
    if (minutesAgo < 60) {
      return `${minutesAgo} min ago`;
    }

    const hoursAgo = Math.floor(minutesAgo / 60);
    if (hoursAgo < 24) {
      return `${hoursAgo} hour${hoursAgo === 1 ? "" : "s"} ago`;
    }

    const daysAgo = Math.floor(hoursAgo / 24);
    if (daysAgo < 30) {
      return `${daysAgo} day${daysAgo === 1 ? "" : "s"} ago`;
    }

    const monthsAgo = Math.floor(daysAgo / 30);
    if (monthsAgo < 12) {
      return `${monthsAgo} month${monthsAgo === 1 ? "" : "s"} ago`;
    }

    const yearsAgo = Math.floor(monthsAgo / 12);
    return `${yearsAgo} year${yearsAgo === 1 ? "" : "s"} ago`;
  }

  function isOverdue(dateString: string): boolean {
    if (!dateString) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(dateString);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate < today;
  }

  function isValidTaskName(name: string): boolean {
    const regex = /^(?=(?:.*\S){3,}).+$/;
    return regex.test(name.trim());
  }

  function isPastDate(dateString: string): boolean {
    if (!dateString) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(dateString);
    selectedDate.setHours(0, 0, 0, 0);

    return selectedDate < today;
  }

  // Returns the action buttons appropriate for a task's current status
  function getActionButtons(status: Status, index: number): string {
    if (status === "todo") {
      return `
        <button data-index="${index}" class="start-btn flex justify-center items-center gap-2 text-[12px] bg-amber-100 py-2.5 px-3 text-amber-700 rounded-[15px] hover:scale-110 transition-all duration-300 hover:bg-amber-400/50 cursor-pointer"><i class="fa-solid fa-play"></i> <p>Start</p></button>
        <button data-index="${index}" class="complete-btn flex justify-center items-center gap-2 text-[12px] bg-green-100 py-2.5 px-3 text-green-700 rounded-[15px] hover:scale-110 transition-all duration-300 hover:bg-green-400/50 cursor-pointer"><i class="fa-solid fa-check"></i> <p>Complete</p></button>
      `;
    }
    if (status === "inProgress") {
      return `
        <button data-index="${index}" class="todo-btn flex justify-center items-center gap-2 text-[12px] bg-gray-100 py-2.5 px-3 text-gray-700 rounded-[15px] hover:scale-110 transition-all duration-300 hover:bg-gray-300 cursor-pointer"><i class="fa-solid fa-arrow-rotate-left"></i> <p>To Do</p></button>
        <button data-index="${index}" class="complete-btn flex justify-center items-center gap-2 text-[12px] bg-green-100 py-2.5 px-3 text-green-700 rounded-[15px] hover:scale-110 transition-all duration-300 hover:bg-green-400/50 cursor-pointer"><i class="fa-solid fa-check"></i> <p>Complete</p></button>
      `;
    }
    // completed
    return `
      <button data-index="${index}" class="todo-btn flex justify-center items-center gap-2 text-[12px] bg-gray-100 py-2.5 px-3 text-gray-700 rounded-[15px] hover:scale-110 transition-all duration-300 hover:bg-gray-300 cursor-pointer"><i class="fa-solid fa-arrow-rotate-left"></i> <p>To Do</p></button>
      <button data-index="${index}" class="start-btn flex justify-center items-center gap-2 text-[12px] bg-amber-100 py-2.5 px-3 text-amber-700 rounded-[15px] hover:scale-110 transition-all duration-300 hover:bg-amber-400/50 cursor-pointer"><i class="fa-solid fa-play"></i> <p>Start</p></button>
    `;
  }

  function buildCard(task: Task, index: number): string {
    const nameClasses =
      task.status === "completed"
        ? "font-bold line-through text-slate-400"
        : "font-bold";

    return `
      <div class="shadow border border-gray-200 rounded-[10px] p-5 my-5 flex-col group flex">
        <div class="flex justify-between">
          <div>
            <p class="text-slate-300 text-[12px]">#00${index + 1}</p>
          </div>
          <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition duration-150">
            <button data-index="${index}" class="update-btn text-slate-500 p-2 rounded-[5px] text-[12px] hover:bg-blue-100 hover:text-blue-600 duration-150 cursor-pointer"><i class="fa-solid fa-pencil"></i></button>
            <button data-index="${index}" class="delete-btn text-slate-500 p-2 rounded-[5px] text-[12px] hover:bg-red-100 hover:text-red-600 duration-150 cursor-pointer"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>

        <h3 class="${nameClasses}">${task.name}</h3>
        ${showPriority(task.priority)}
        <div class="flex gap-4 items-center">
          <span class="flex justify-center items-center w-fit gap-2 text-[12px] ${isOverdue(task.date) ? "text-red-500 font-semibold" : "text-slate-400"}">
            <i class="fa-solid fa-calendar"></i>
            <p>${task.date}${isOverdue(task.date) ? " (Overdue)" : ""}</p>
          </span>
          <span class="flex justify-center items-center w-fit gap-2 text-slate-400 text-[12px]">
            <i class="fa-solid fa-clock"></i>
            <p>${showTime(task.createdAt)}</p>
          </span>
        </div>

        <hr class="my-7 text-slate-200">

        <div class="flex gap-3 justify-center items-center w-fit">
          ${getActionButtons(task.status, index)}
        </div>
      </div>
    `;
  }

  function showTasks() {
    let todoBox = "";
    let progressBox = "";
    let completedBox = "";

    for (let i = 0; i < taskList.length; i++) {
      const task = taskList[i];
      const cardHtml = buildCard(task, i);

      if (task.status === "todo") {
        todoBox += cardHtml;
      } else if (task.status === "inProgress") {
        progressBox += cardHtml;
      } else {
        completedBox += cardHtml;
      }
    }

    renderColumn(
      "tasksContainer",
      "emptyState",
      "taskCount",
      todoBox,
      taskList.filter((t) => t.status === "todo").length,
    );
    renderColumn(
      "inProgressContainer",
      "inProgressEmptyState",
      "inProgressCount",
      progressBox,
      taskList.filter((t) => t.status === "inProgress").length,
    );
    renderColumn(
      "completedContainer",
      "completedEmptyState",
      "completedCount",
      completedBox,
      taskList.filter((t) => t.status === "completed").length,
    );
  }

  function renderColumn(
    containerId: string,
    emptyStateId: string,
    countId: string,
    box: string,
    count: number,
  ): void {
    const container = document.getElementById(containerId);
    const emptyState = document.getElementById(emptyStateId);
    const countLabel = document.getElementById(countId);

    if (container) {
      container.innerHTML = box;
    }

    if (count > 0) {
      emptyState?.classList.add("hidden");
      emptyState?.classList.remove("flex");
    } else {
      emptyState?.classList.remove("hidden");
      emptyState?.classList.add("flex");
    }

    if (countLabel) {
      countLabel.textContent = `${count} task${count === 1 ? "" : "s"}`;
    }
  }

  submit?.addEventListener("click", (e) => {
    e.preventDefault();
    const success = addTask();

    if (success) {
      modal?.classList.remove("flex");
      modal?.classList.add("hidden");
    }
  });

  // Single delegated listener covers all three columns, since they share
  // the same board section as a common ancestor.
  const board = document.getElementById("board");

  board?.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;

    const deleteBtn = target.closest(".delete-btn");
    if (deleteBtn) {
      const index = Number(deleteBtn.getAttribute("data-index"));
      taskList.splice(index, 1);
      localStorage.setItem("Tasks", JSON.stringify(taskList));
      showTasks();
      return;
    }

    const updateBtn = target.closest(".update-btn");
    if (updateBtn) {
      const index = Number(updateBtn.getAttribute("data-index"));
      modal?.classList.remove("hidden");
      modal?.classList.add("flex");
      update?.classList.remove("hidden");
      submit?.classList.add("hidden");
      updateTask(index);
      return;
    }

    const startBtn = target.closest(".start-btn");
    if (startBtn) {
      const index = Number(startBtn.getAttribute("data-index"));
      taskList[index].status = "inProgress";
      localStorage.setItem("Tasks", JSON.stringify(taskList));
      showTasks();
      return;
    }

    const completeBtn = target.closest(".complete-btn");
    if (completeBtn) {
      const index = Number(completeBtn.getAttribute("data-index"));
      taskList[index].status = "completed";
      localStorage.setItem("Tasks", JSON.stringify(taskList));
      showTasks();
      return;
    }

    const todoBtn = target.closest(".todo-btn");
    if (todoBtn) {
      const index = Number(todoBtn.getAttribute("data-index"));
      taskList[index].status = "todo";
      localStorage.setItem("Tasks", JSON.stringify(taskList));
      showTasks();
      return;
    }
  });

  let updatedIndex = 0;
  function updateTask(index: number) {
    updatedIndex = index;
    const task = taskList[index];
    taskName.value = task.name;
    priority.value = task.priority;
    date.value = task.date;
    description.value = task.description;
  }

  update?.addEventListener("click", (e) => {
    e.preventDefault();
    modal?.classList.add("hidden");

    let updatedTask: Task = {
      name: taskName.value,
      priority: priority.value,
      date: date.value,
      description: description.value,
      createdAt: taskList[updatedIndex].createdAt,
      status: taskList[updatedIndex].status, // keep the task's current column
    };

    taskList.splice(updatedIndex, 1, updatedTask);
    showTasks();
    clearForm();
    localStorage.setItem("Tasks", JSON.stringify(taskList));
  });
})();
