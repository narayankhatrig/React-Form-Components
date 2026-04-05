import React from 'react';
import { useState } from 'react';
import TodoApp from "./todo-app.jsx";

const TodoInput = ({ addTodo }) => {

 const [todo, setTodo] = useState("");

    const onTodoChange = (e) => {
        console.log("Todo changed", e.target.value);
        setTodo(e.target.value);
    };

    const onSubmit = async (e) => {
        const data = {
            todo,
        };
        e.preventDefault();
        addTodo(todo);
        setTodo(""); 
        //console.log("form submitted", data);
        //await fetch("http://localhost:8080/api/contact-us", {
         //   method: "POST",
          //  body: JSON.stringify(data),
        //});
    };

 return (
    <div style={{
        width:'300px', 
        margin: '0px auto', 
        border:'1px solid gray',
        borderRadius: '10px',
        padding:'20px 20px',
        boxSizing: 'border-box'
        }}
    >
        <h5>Add Todos</h5>
        <form
            onSubmit={onSubmit}
            style={{
                display:'flex', 
                flexDirection: 'column', 
                alignItems: 'start',
                gap: '10px'
                }}
        >

            <div style={{
                display:'flex', 
                flexDirection: 'column', 
                alignItems: 'start',
                gap: '6px',
                width: "100%"
                }}
            >
                <label>Enter todo</label>
                <input style={{width: "100%" , padding: '10px 5px'}} type="Text" required={true} placeholder='Enter todo item' name="todo" value={todo} onChange={onTodoChange} />
            </div>

            

            <button style={{marginTop: "10px", padding: "10px 5px", width: "100%"}}>Add Todo</button>
        </form>
    </div>

  );
};


export default TodoInput;
