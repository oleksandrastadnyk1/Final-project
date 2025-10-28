import { initCalendar } from './calendar.js';
import { initTodo } from './todo.js';

document.addEventListener('DOMContentLoaded', () => {
    initCalendar(); 
    initTodo(); 
    console.log("Додаток 'To Do List' успішно ініціалізовано.");
});