let inputBox = document.querySelector("#input-box");
let listContainer = document.querySelector("#list-container");
let addBtn = document.getElementById("add");

// 🧠 Main Data Array
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ----------------------
// ADD TODO
// ----------------------
addBtn.addEventListener("click", addTodo);

function addTodo() {
  let text = inputBox.value.trim();

  if (text === "") {
    alert("Please enter something");
    return;
  }

  let newTodo = {
    id: Date.now(), // unique id
    text: text,
    completed: false
  };

  todos.push(newTodo); // push() used

  inputBox.value = "";

  saveData();
  renderTodos();
}

// ----------------------
// RENDER FUNCTION
// ----------------------
function renderTodos(filter = "all") {
  listContainer.innerHTML = "";

  let filteredTodos = todos;

  if (filter === "completed") {
    filteredTodos = todos.filter(todo => todo.completed);
  } 
  else if (filter === "pending") {
    filteredTodos = todos.filter(todo => !todo.completed);
  }

  filteredTodos.forEach(todo => {
    let li = document.createElement("li");
    li.textContent = todo.text;

    if (todo.completed) {
      li.classList.add("checked");
    }

    li.setAttribute("data-id", todo.id);

    let span = document.createElement("span");
    span.textContent = "\u00d7";

    li.appendChild(span);
    listContainer.appendChild(li);
  });
}

// ----------------------
// TOGGLE & DELETE (Event Delegation)
// ----------------------
listContainer.addEventListener("click", function (e) {

  let id = Number(e.target.parentElement.getAttribute("data-id"));

  // DELETE
  if (e.target.tagName === "SPAN") {
    todos = todos.filter(todo => todo.id !== id); // filter() used
    saveData();
    renderTodos();
  }

  // TOGGLE COMPLETE
  if (e.target.tagName === "LI") {
    todos = todos.map(todo => {
      if (todo.id === Number(e.target.getAttribute("data-id"))) {
        return { ...todo, completed: !todo.completed }; // map() used
      }
      return todo;
    });

    saveData();
    renderTodos();
  }
});

// ----------------------
// SAVE TO LOCAL STORAGE
// ----------------------
function saveData() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Initial render
renderTodos();
