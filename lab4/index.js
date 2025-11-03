let todos = [];
let filter = "all";
const addTodo = () => {
  const todoInput = document.getElementById("todo-input");
  const todoText = todoInput.value.trim();
  if (todoText !== "") {
    todos.push({ text: todoText, completed: false });
    todoInput.value = "";
    renderTodos();
  }
};

const setFilter = (newFilter) => {
  filter = newFilter;
  //   for (let btn in ["all", "active", "completed"]) {
  //     let b = document.getElementById(btn);
  //     if (btn === newFilter) {
  //       b.classList.add("bg-green-500");
  //       b.classList.remove("bg-blue-500");
  //     } else {
  //       b.classList.add("bg-blue-500");
  //       b.classList.remove("bg-green-500");
  //     }
  //   }
  renderTodos();
};
const renderTodos = () => {
  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";
  for (let todo of todos) {
    if (filter === "completed" && !todo.completed) continue;
    if (filter === "active" && todo.completed) continue;
    const divElement = document.createElement("div");
    const deleteButton = document.createElement("button");
    const todoList = document.getElementById("todo-list");
    const listItem = document.createElement("li");
    listItem.setAttribute("id", `todo-${todos.length - 1}`);
    divElement.setAttribute(
      "class",
      "p-2 border-b hover:bg-gray-100 rounded flex items-center justify-between"
    );
    divElement.addEventListener("click", () => {
      toggleTodo(todo.text);
    });
    listItem.textContent = todo.text;
    divElement.appendChild(listItem);
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute(
      "class",
      "ml-4 bg-red-500 text-white p-1 rounded"
    );
    deleteButton.addEventListener("click", (event) => {
      removeTodo(todo.text);
    });
    divElement.appendChild(deleteButton);
    todoList.appendChild(divElement);
  }
};

const toggleTodo = (text) => {
  const index = todos.findIndex((todo) => todo.text === text);
  alert(todos[index].text);
  if (index !== -1) todos[index].completed = !todos[index].completed;
  renderTodos();
};

const removeTodo = (text) => {
  todos = todos.filter((todo) => todo.text !== text);
  renderTodos();
};
