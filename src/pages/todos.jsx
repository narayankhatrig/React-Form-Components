import React from 'react';
import TodoInput from '../components/todos/todo-input';
import TodoList from '../components/todos/todo-list';
import TodoApp from '../components/todos/todo-app';

const TodoPage = () => {
  return <div style={{minHeight: "100vh"}}>
    {/*<TodoInput/>
    <TodoList/>*/}
    <TodoApp/>
  </div>
};

export default TodoPage;
