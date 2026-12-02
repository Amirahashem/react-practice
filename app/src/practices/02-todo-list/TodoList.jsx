import {useState} from 'react';
import './TodoList.css';

function TodoList() {
    const [todos, setTodos] = useState(["learn react", "learn redux", "learn react router"]);
    const [newTodo, setNewTodo] = useState("");

    const addTodo = () => {
        setTodos([...todos, newTodo]);
        setNewTodo(" ");
    }

    const deleteTodo = (index) => {
        setTodos(todos.filter((_, i) => i !== index));
    }

    return(
        <div className="todo-list">
        <h2 className="todo-list-title">Todo List</h2>
            {/* Add Todo */}
            <div className="todo-form">
                <input onChange={(e)=>setNewTodo(e.target.value)} type="text" placeholder="Add Todo" />
                <button onClick={addTodo}>Add</button>
            </div>
            {/* Read Todos */}
            {todos.map((todo, index) => {
                return <div key={index} className="todo">
                    <p>{todo}</p>
                    <button onClick={() => deleteTodo(index)}>Delete</button>
                    </div>
            })}
        </div>
    );
}

export default TodoList;