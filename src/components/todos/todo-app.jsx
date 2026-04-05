import React, { useState } from "react";
import TodoInput from "./todo-input";
import TodoList from "./todo-list";

const TodoApp = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
  };

  return (
    <div>
      <TodoInput addTodo={addTodo} />
      <TodoList todos={todos} />
    </div>
  );
};

export default TodoApp;