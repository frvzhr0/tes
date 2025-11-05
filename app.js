// This file contains the main JavaScript logic for the application. It handles the drag-and-drop functionality, adding and removing tasks, and updating the user interface.

document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskButton = document.getElementById('add-task');
    const taskList = document.getElementById('task-list');

    // Load tasks from local storage
    loadTasks();

    // Add task event
    addTaskButton.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        if (taskText) {
            addTask(taskText);
            taskInput.value = '';
        }
    });

    // Add task function
    function addTask(taskText) {
        const taskItem = document.createElement('li');
        taskItem.textContent = taskText;
        taskItem.draggable = true;

        // Drag and drop functionality
        taskItem.addEventListener('dragstart', () => {
            taskItem.classList.add('dragging');
        });

        taskItem.addEventListener('dragend', () => {
            taskItem.classList.remove('dragging');
        });

        taskItem.addEventListener('dragover', (e) => {
            e.preventDefault();
            const draggingItem = document.querySelector('.dragging');
            const allItems = [...taskList.querySelectorAll('li:not(.dragging)')];
            const nextItem = allItems.find(item => {
                return e.clientY <= item.getBoundingClientRect().top + item.offsetHeight / 2;
            });
            taskList.insertBefore(draggingItem, nextItem);
        });

        taskItem.addEventListener('dblclick', () => {
            taskItem.remove();
            saveTasks();
        });

        taskList.appendChild(taskItem);
        saveTasks();
    }

    // Load tasks from local storage
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => addTask(task));
    }

    // Save tasks to local storage
    function saveTasks() {
        const tasks = [...taskList.querySelectorAll('li')].map(item => item.textContent);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
});