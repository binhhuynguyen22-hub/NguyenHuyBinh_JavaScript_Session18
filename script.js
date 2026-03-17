let toDos = [
    {id: "P01", task: "Nghe nhạc", isDone: true},
    {id: "P02", task: "chơi game", isDone: true},
    {id: "P03", task: "Xem phim", isDone: false},
];

let data = localStorage.getItem("listTodo");
if (data) {
    toDos = JSON.parse(data);
} else {
    localStorage.setItem("listTodo", JSON.stringify(toDos));
}

let listTaskElement = document.getElementById("list-task");
let inputElement = document.getElementById("input-task");
let inputButton = document.getElementById("btn-task");

let editId = null;

let handleRenderData = () => {
    listTaskElement.innerHTML = "";

    toDos.forEach((todo) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${todo.task}
            <button onclick="handleDelete('${todo.id}')">Xóa</button>
            <button onclick="handleStartEdit('${todo.id}')">Sửa</button>
        `;

        listTaskElement.appendChild(li);
    });
};

handleRenderData();

inputButton.addEventListener("click", () => {
    let nameTask = inputElement.value.trim();
    if (nameTask === "") return;

    if (editId !== null) {
        let index = toDos.findIndex(todo => todo.id == editId);
        if (index !== -1) {
            toDos[index].task = nameTask;
        }
        editId = null;
    } else {
        let newTask = {
            id: Date.now(),
            task: nameTask,
            isDone: false,
        };
        toDos.push(newTask);
    }

    localStorage.setItem("listTodo", JSON.stringify(toDos));
    inputElement.value = "";
    handleRenderData();
});

function handleDelete(id) {
    toDos = toDos.filter(todo => todo.id != id);
    localStorage.setItem("listTodo", JSON.stringify(toDos));
    handleRenderData();
}

function handleStartEdit(id) {
    let todo = toDos.find(todo => todo.id == id);
    if (todo) {
        inputElement.value = todo.task;
        editId = id;
    }
}