import React from 'react';
import { createRoot } from 'react-dom/client';
import TodoList from './TodoList.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TodoList />
  </React.StrictMode>,
);
