# Todo List Framework Comparison

This workspace contains the same Todo List component implemented with Vite in three frontend frameworks:

- React with JSX and functional components
- Vue.js with a Single File Component and template syntax
- Svelte with Svelte component syntax

Each implementation includes identical behavior:

- Display todo items
- Add a new item from an input field
- Delete an item
- Toggle completed state with a checkbox
- Show an empty-state message when there are no todos
- Render the list dynamically from local component state

## Run

Install dependencies:

```sh
npm install
```

Run one implementation:

```sh
npm run dev:react
npm run dev:vue
npm run dev:svelte
```

Build all implementations:

```sh
npm run build
```

## Comparative Notes

### Declarative Syntax

React declares UI with JSX, Vue declares UI in the `<template>` block, and Svelte declares UI directly in component markup. In all three, the rendered interface is described as a function of current todo state.

### Component Abstraction

Each app keeps the Todo List inside a single `TodoList` component. This makes the component easy to compare because state, rendering, and event handlers are grouped in the same conceptual unit.

### State Management

React uses `useState`, Vue uses `ref`, and Svelte uses top-level component variables. All state is local to the component and includes the todo array plus the current input value.

### Event Handling

React uses `onSubmit`, `onChange`, and `onClick` props. Vue uses `@submit`, `@input` through `v-model`, and `@click`. Svelte uses `on:submit`, `bind:value`, and `on:click`.

### Conditional Rendering

React uses a JavaScript conditional expression, Vue uses `v-if` / `v-else`, and Svelte uses `{#if}` / `{:else}`.

### List Rendering

React maps over todos with `todos.map`. Vue uses `v-for`. Svelte uses `{#each}`. Each item is keyed by its `id`.

### Readability

The examples use clear names, small event handlers, and the same initial data and behavior across frameworks. The similar structure makes differences in framework syntax easier to see.

### Conciseness

Svelte is the most compact because state variables and markup live directly in the component without wrapper APIs. Vue is concise because template directives handle common UI patterns. React is explicit because state updates and rendering logic are plain JavaScript.

### Maintainability

All three implementations keep logic local, avoid external UI libraries, use stable ids for list keys, and separate styling from behavior. The component can be extracted, tested, or extended without changing the app bootstrap code.
