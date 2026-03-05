
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const completedCount = document.getElementById("completedCount");
const totalCount = document.getElementById("totalCount");

let tasks = [];
let idCounter = 1;


// ========================
// 2. RENDER DANH SÁCH
// ========================

function renderTasks() {

  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <div class="empty-state-text">
          Chưa có công việc nào. Hãy thêm công việc mới!
        </div>
      </div>
    `;
  } else {

    tasks.forEach(function(task) {

      const div = document.createElement("div");
      div.className = "task-item";
      if (task.completed) {
        div.classList.add("completed");
      }

      div.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""} />
        <span class="task-text ${task.completed ? "completed" : ""}">
          ${task.name}
        </span>
        <div class="task-actions">
          <button onclick="editTask(${task.id})" class="btn-edit">✏️ Sửa</button>
          <button onclick="deleteTask(${task.id})" class="btn-delete">🗑️ Xóa</button>
        </div>
      `;

      const checkbox = div.querySelector(".task-checkbox");

      checkbox.addEventListener("change", function() {
        toggleComplete(task.id);
      });

      taskList.appendChild(div);
    });
  }

  updateFooter();
}


// ========================
// 3. THÊM CÔNG VIỆC
// ========================

function addTask() {

  const value = taskInput.value.trim();

  if (value === "") {
    alert("Không được để trống!");
    return;
  }

  tasks.push({
    id: idCounter++,
    name: value,
    completed: false
  });

  taskInput.value = "";
  taskInput.focus();

  renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});


// ========================
// 4. HOÀN THÀNH
// ========================

function toggleComplete(id) {

  tasks.forEach(function(task) {
    if (task.id === id) {
      task.completed = !task.completed;
    }
  });

  renderTasks();
}


// ========================
// 5. XÓA
// ========================

function deleteTask(id) {

  const confirmDelete = confirm("Bạn có chắc muốn xóa?");

  if (!confirmDelete) return;

  tasks = tasks.filter(function(task) {
    return task.id !== id;
  });

  renderTasks();
}


// ========================
// 6. SỬA
// ========================

function editTask(id) {

  const task = tasks.find(function(t) {
    return t.id === id;
  });

  const newName = prompt("Nhập tên mới:", task.name);

  if (newName === null) return;

  if (newName.trim() === "") {
    alert("Không được để trống!");
    return;
  }

  task.name = newName.trim();

  renderTasks();
}


// ========================
// 7. FOOTER
// ========================

function updateFooter() {

  totalCount.textContent = tasks.length;

  const completed = tasks.filter(function(task) {
    return task.completed;
  });

  completedCount.textContent = completed.length;

  // Nếu hoàn thành tất cả
  if (tasks.length > 0 && completed.length === tasks.length) {

    const footer = document.querySelector(".footer");

    if (!document.querySelector(".completion-badge")) {

      const badge = document.createElement("div");
      badge.className = "completion-badge";
      badge.innerHTML = `
        <span class="check-icon">✔</span>
        Hoàn thành tất cả
      `;

      footer.appendChild(badge);
    }

  } else {
    const badge = document.querySelector(".completion-badge");
    if (badge) badge.remove();
  }
}

// ========================
// 8. CHẠY LẦN ĐẦU
// ========================
renderTasks();