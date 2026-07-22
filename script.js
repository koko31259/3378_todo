const inputbox = document.getElementById("input");
const addTask = document.getElementById("button");
const list = document.getElementById("ul");

let todo = [];

function addToDo() {
    const task = inputbox.value.trim();

    if (task === "") {
        return;
    }

    todo.push(task);
    inputbox.value = "";
    renderTodo();
}

function createTodo(item, index) {
    const li = document.createElement("li");
    li.innerText = item;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", () => {
        deleteList(index);
    });

    li.appendChild(deleteBtn);

    return li;
}

function deleteList(index) {
    todo.splice(index, 1);
    renderTodo();
}

function renderTodo() {
    list.innerHTML = "";

    todo.forEach((item, index) => {
        const li = createTodo(item, index);
        list.appendChild(li);
    });
}

addTask.addEventListener("click", addToDo);