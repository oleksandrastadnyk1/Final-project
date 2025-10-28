import { loadData, saveData } from './localstorage.js'; 

const todoListContainer = document.getElementById('todo-list-container');
const addListBtn = document.getElementById('add-new-list-btn');

let todoLists = []; 

function createTaskHTML(task, listIndex, taskIndex) {
    const isCompleted = task.completed ? 'completed' : '';
    return `
        <li class="todo-item ${isCompleted}" data-list-index="${listIndex}" data-task-index="${taskIndex}">
            <span class="checkbox"></span>
            <span class="task-text">${task.text}</span>
            <button class="button delete-button" data-action="delete-task" title="Видалити завдання">Видалити</button>
        </li>
    `;
}

function createListHTML(list, listIndex) {
    const tasksHTML = list.tasks.map((task, taskIndex) => createTaskHTML(task, listIndex, taskIndex)).join('');

    return `
        <div class="todo-list" data-list-index="${listIndex}">
            <div class="list-header">
                <h4>${list.name}</h4>
                <button class="button delete-button" data-action="delete-list" title="Видалити список">Видалити Список</button>
            </div>
            <ul class="list-items">
                ${tasksHTML}
            </ul>
            <form class="add-task-form" data-list-index="${listIndex}">
                <input type="text" placeholder="Нове завдання..." required>
                <button class="button primary-button" type="submit">Додати</button>
            </form>
        </div>
    `;
}

/* Рендер всіх списків справ та оновлення DOM */
function renderLists() {
    todoListContainer.innerHTML = todoLists.map((list, index) => createListHTML(list, index)).join('');
}

/* Додавання нового списку справ */
function addNewList() {
    const listName = prompt("Введіть назву нового списку завдань:");
    if (listName && listName.trim() !== "") {
        todoLists.push({
            name: listName.trim(),
            tasks: []
        });
        saveData(todoLists); 
        renderLists();
    }
}

function handleListClick(event) {
    const target = event.target;
    
    // видалення списку
    if (target.dataset.action === 'delete-list') {
        const listElement = target.closest('.todo-list');
        const listIndex = parseInt(listElement.dataset.listIndex);

        if (confirm(`Ви впевнені, що хочете видалити список "${todoLists[listIndex].name}"? Усі завдання будуть втрачені.`)) {
            todoLists.splice(listIndex, 1);
            saveData(todoLists);
            renderLists();
        }
        return;
    }

    const listItem = target.closest('.todo-item');
    if (!listItem) return;

    const listIndex = parseInt(listItem.dataset.listIndex);
    const taskIndex = parseInt(listItem.dataset.taskIndex);

    // видалення завдання
    if (target.dataset.action === 'delete-task') {
        todoLists[listIndex].tasks.splice(taskIndex, 1);
        saveData(todoLists);
        renderLists(); 
        return;
    }

    // перемикання стану завдання
    if (target.classList.contains('todo-item') || target.classList.contains('task-text') || target.classList.contains('checkbox')) {
        const task = todoLists[listIndex].tasks[taskIndex];
        task.completed = !task.completed;
        saveData(todoLists);
        listItem.classList.toggle('completed'); 
    }
}

/* обробка додавання нового завдання */
function handleAddTask(event) {
    event.preventDefault();

    const form = event.target;
    const listIndex = parseInt(form.dataset.listIndex);
    const input = form.querySelector('input[type="text"]');
    const taskText = input.value.trim();

    if (taskText) {
        todoLists[listIndex].tasks.push({
            text: taskText,
            completed: false
        });

        saveData(todoLists);
        renderLists(); 
        input.value = ''; 
    }
}

addListBtn.addEventListener('click', addNewList);
todoListContainer.addEventListener('click', handleListClick); 
todoListContainer.addEventListener('submit', handleAddTask);

export function initTodo() {
    todoLists = loadData(); 
    
    if (todoLists.length === 0) {
        todoLists.push({ name: "Основні завдання", tasks: [] });
        saveData(todoLists);
    }
    renderLists(); 
}