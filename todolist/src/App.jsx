import React, { useState, useEffect } from "react";

import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoColumn from "./components/TodoColumn";
import todoIcon from "./assets/direct-hit.png";
import doingIcon from "./assets/glowing-star.png";
import doneIcon from "./assets/check-mark-button.png";

const oldTodos = localStorage.getItem("todos");

const App = () => {
  const [todos, setTodos] = useState(JSON.parse(oldTodos) || []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleDelete = (todoIndex) => {
    const newTodos = todos.filter((todo, index) => index !== todoIndex);
    setTodos(newTodos);
  };

  return (
    <div className="app">
      <TodoForm setTodos={setTodos} />
      <main className="app_main">
        <TodoColumn
          title="To do"
          icon={todoIcon}
          todos={todos}
          status="todo"
          handleDelete={handleDelete}
        />
        <TodoColumn
          title="Doing"
          icon={doingIcon}
          todos={todos}
          status="doing"
          handleDelete={handleDelete}
        />
        <TodoColumn
          title="Done"
          icon={doneIcon}
          todos={todos}
          status="done"
          handleDelete={handleDelete}
        />
      </main>
    </div>
  );
};

export default App;
