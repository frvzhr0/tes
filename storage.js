// This file provides utility functions for managing local storage.
// It includes functions to save and retrieve the to-do list items from the browser's local storage.

const STORAGE_KEY = 'todoList';

export function saveToLocalStorage(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function getFromLocalStorage() {
    const todos = localStorage.getItem(STORAGE_KEY);
    return todos ? JSON.parse(todos) : [];
}

export function clearLocalStorage() {
    localStorage.removeItem(STORAGE_KEY);
}