import TodoItem from "./TodoItem";
import './TodoList.modoule.css'
export default function TodoList({todos, setTodos}){
    const sortedTodos=todos.slice().sort((a,b)=>Number(a.done)-Number(b.done));
    return <div className="list">
         {sortedTodos.map((item)=>(
            <TodoItem 
            key={item.name}
            item={item} 
            todos={todos} 
            setTodos={setTodos}/>
        ))}
    </div>
}