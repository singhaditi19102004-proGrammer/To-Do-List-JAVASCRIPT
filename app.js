const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');


document.addEventListener('DOMContentLoaded', getTodos);


function addTask() {
    if (input.value.trim() === "") return;

    createTodoElement(input.value);
    saveLocalTodo(input.value);
    input.value = "";
}


function createTodoElement(text) {
    const li = document.createElement('li');
    
    li.innerHTML = `
        <span class="todo-text">${text}</span>
        <button class="delete-btn">Delete</button>
    `;

    
    li.querySelector('.todo-text').addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        removeLocalTodo(text);
    });

    todoList.appendChild(li);
}


addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});


function saveLocalTodo(todo) {
    let todos = localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [];
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function getTodos() {
    let todos = localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [];
    todos.forEach(todo => createTodoElement(todo));
}

function removeLocalTodo(todo) {
    let todos = JSON.parse(localStorage.getItem('todos'));
    const index = todos.indexOf(todo);
    todos.splice(index, 1);
    localStorage.setItem('todos', JSON.stringify(todos));
}