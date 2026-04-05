import React from 'react';

const TodoList = ({ todos = [] }) => {
  return <div>
    <h4>Todo List</h4>

    <div style={{
        width:'300px', 
        margin: '0px auto', 
        border:'1px solid gray',
        borderRadius: '10px',
        padding:'20px 20px',
        boxSizing: 'border-box'
        }}>
      <ol>
         {todos.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>  
    </div>

  </div>;
};

export default TodoList;
