# To-Do App

A minimal React and TypeScript to-do application. To-dos are stored in memory only and reset when the page is refreshed.

## Features

- View a list of to-do items
- Add new to-dos
- Mark to-dos as complete or incomplete
- Delete to-dos

Each to-do has a unique ID, a title, and a completed status.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

## Install

```bash
npm install
```

## Run

Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Test

Run the test suite:

```bash
npm test
```

## Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```
src/
  App.tsx              # App state and to-do actions
  components/
    AddTodoForm.tsx    # Form to add a new to-do
    TodoList.tsx       # Renders the list of to-dos
    TodoItem.tsx       # Single to-do row
  types.ts             # Todo type definition
```
