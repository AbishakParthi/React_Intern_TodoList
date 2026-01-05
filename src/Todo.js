import { useState } from "react"
import "./todo.css"
import CreateStars from "./CreateStars"
function Todo() {
    const [task, setTask] = useState("")
    const [todos, setTodos] = useState([])
    const [deletingIndex, setDeletingIndex] = useState(null);
    function addTodo() {
        setTodos([...todos, task])
        setTask("")
    }
    function deleteTodo(index) {
        setTodos(todos.filter((_, i) => i !== index))
        setDeletingIndex(null)
    }
    <CreateStars />
    return (
        <>
            <div id="todocon">
                <div id="todo">
                    <span className="layer"></span>
                    <h1 id="tdlh1">To-Do List</h1>
                    <input id="addinp" type="text" value={task} placeholder="Enter a new task" onChange={e => setTask(e.target.value)} />
                    <button id="add" onClick={addTodo}>Add Task</button>
                </div>
            </div>
            <div className="tasks">
                {todos.map((todo, index) => (
                    <div key={index} className={`task ${deletingIndex === index ? "shrink" : ""}`}>
                        {todo}
                        <button id="del" onClick={_ => {
                            setDeletingIndex(index);
                            setTimeout(() => {
                                deleteTodo(index)
                            }, 300)
                        }}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}
export default Todo