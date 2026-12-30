
import { useState } from 'react'

export const TodoList = () => {
    const [todos, setTodos] = useState([])
    const [newTodo, setNewTodo] = useState('')
    const [editIndex, setEditIndex] = useState(null)

    const handleAddTodo = () => {
        if (newTodo.trim() !== '') {
            setTodos([...todos, newTodo.trim()])
            setNewTodo('')
        }
    }

    const handleDeleteTodo = (index) => {
        const newTodos = [...todos]
        newTodos.splice(index, 1)
        setTodos(newTodos)
    }

    const handleEditTodo = (index) => {
        setNewTodo(todos[index])
        setEditIndex(index)
    }

    const handleUpdateTodo = () => {
        if (newTodo.trim() !== '') {
            const newTodos = [...todos]
            newTodos[editIndex] = newTodo.trim()
            setTodos(newTodos)
            setNewTodo('')
            setEditIndex(null)
        }
    }

    return (
        <div>
            <h1>Todo List</h1>

            <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Enter todo..."
            />

            <button onClick={editIndex !== null ? handleUpdateTodo : handleAddTodo}>
                {editIndex !== null ? 'Update Todo' : 'Add Todo'}
            </button>

            {editIndex !== null && (
                <button onClick={() => {
                    setNewTodo('')
                    setEditIndex(null)
                }}>
                    Cancel
                </button>
            )}

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        {todo}

                        <button onClick={() => handleDeleteTodo(index)}>
                            Delete
                        </button>

                        <button onClick={() => handleEditTodo(index)}>
                            Edit
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
