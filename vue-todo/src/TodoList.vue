<script setup>
import { ref } from 'vue';

const todos = ref([
  { id: 1, text: 'Compare framework syntax', completed: false },
  { id: 2, text: 'Review state handling', completed: true },
]);
const newTodo = ref('');

function addTodo() {
  const text = newTodo.value.trim();
  if (!text) return;

  todos.value.push({
    id: Date.now(),
    text,
    completed: false,
  });
  newTodo.value = '';
}

function toggleTodo(id) {
  const todo = todos.value.find((item) => item.id === id);
  if (todo) {
    todo.completed = !todo.completed;
  }
}

function deleteTodo(id) {
  todos.value = todos.value.filter((todo) => todo.id !== id);
}
</script>

<template>
  <main class="todo-app">
    <section class="todo-panel" aria-labelledby="todo-title">
      <h1 id="todo-title">Vue Todo List</h1>

      <form class="todo-form" @submit.prevent="addTodo">
        <input
          v-model="newTodo"
          type="text"
          placeholder="Add a new todo"
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>

      <p v-if="todos.length === 0" class="empty-state">
        No todos yet. Add one above.
      </p>

      <ul v-else class="todo-list">
        <li v-for="todo in todos" :key="todo.id" class="todo-item">
          <label>
            <input
              type="checkbox"
              :checked="todo.completed"
              @change="toggleTodo(todo.id)"
            />
            <span :class="{ completed: todo.completed }">
              {{ todo.text }}
            </span>
          </label>
          <button type="button" @click="deleteTodo(todo.id)">Delete</button>
        </li>
      </ul>
    </section>
  </main>
</template>
