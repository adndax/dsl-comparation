<script>
  let todos = [
    { id: 1, text: 'Compare framework syntax', completed: false },
    { id: 2, text: 'Review state handling', completed: true },
  ];
  let newTodo = '';

  function addTodo() {
    const text = newTodo.trim();
    if (!text) return;

    todos = [
      ...todos,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ];
    newTodo = '';
  }

  function toggleTodo(id) {
    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
  }

  function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
  }
</script>

<main class="todo-app">
  <section class="todo-panel" aria-labelledby="todo-title">
    <h1 id="todo-title">Svelte Todo List</h1>

    <form class="todo-form" on:submit|preventDefault={addTodo}>
      <input
        bind:value={newTodo}
        type="text"
        placeholder="Add a new todo"
        aria-label="New todo"
      />
      <button type="submit">Add</button>
    </form>

    {#if todos.length === 0}
      <p class="empty-state">No todos yet. Add one above.</p>
    {:else}
      <ul class="todo-list">
        {#each todos as todo (todo.id)}
          <li class="todo-item">
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                on:change={() => toggleTodo(todo.id)}
              />
              <span class:completed={todo.completed}>
                {todo.text}
              </span>
            </label>
            <button type="button" on:click={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
</main>
