import { mount } from 'svelte';
import TodoList from './TodoList.svelte';
import './styles.css';

mount(TodoList, {
  target: document.getElementById('app'),
});
