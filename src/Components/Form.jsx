import { useState } from "react";
import './Form.modoule.css';

export default function Form({todos, setTodos}){
    const[todo, setTodo] =useState({name:"Enter to do item", done: false});
    function handleSubmit(e){
        e.preventDefault()
        setTodos([...todos,todo]);
        setTodo({name:"", done: false})
    }
    return <form className="todoform" onSubmit={handleSubmit}>
                <input className="input" onChange= {(e)=>setTodo({name: e.target.value, done: false})} 
                type="text" 
                value={todo.name} />
                <button className="button" type="submit">Add</button>
            </form>
}