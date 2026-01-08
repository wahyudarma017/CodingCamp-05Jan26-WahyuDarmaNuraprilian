const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const filter = document.getElementById("filter");
const deleteAll = document.getElementById("deleteAll");

let todos = [];

function renderTodos() {
    todoList.innerHTML = "";

    let filteredTodos = todos.filter(todo => {
        if (filter.value === "completed") return todo.completed;
        if (filter.value === "pending") return !todo.completed;
        return true;
    });

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `<tr>
      <td colspan="4" class="empty">No task found</td>
    </tr>`;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
      <td>${todo.text}</td>
      <td>${todo.date}</td>
      <td class="status ${todo.completed ? "completed" : "pending"}">
        ${todo.completed ? "Completed" : "Pending"}
      </td>
      <td>
        <button class="action-btn done">✔</button>
        <button class="action-btn delete">✖</button>
      </td>
    `;

        row.querySelector(".done").onclick = () => {
            todo.completed = !todo.completed;
            renderTodos();
        };

        row.querySelector(".delete").onclick = () => {
            todos.splice(index, 1);
            renderTodos();
        };

        todoList.appendChild(row);
    });
}

addBtn.addEventListener("click", () => {
    if (todoInput.value === "" || dateInput.value === "") return;

    todos.push({
        text: todoInput.value,
        date: dateInput.value,
        completed: false
    });

    todoInput.value = "";
    dateInput.value = "";
    renderTodos();
});

filter.addEventListener("change", renderTodos);

deleteAll.addEventListener("click", () => {
    todos = [];
    renderTodos();
});
