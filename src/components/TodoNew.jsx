import React, { useState } from 'react'

const TodoNew = () => {

    const[todos, setTodo] = useState([])
    const[newtodo, setNewTodo] = useState('')
    const[editIndex, setEditIndex] = useState(null)


    const handelAddtodo = () => {
        if(newtodo.trim() !== ''){
            setTodo([...todos, newtodo])
            setNewTodo('')
        }
    }

    const handleDeleteTodo  = (index) =>{
        const newTodos = [...todos]
        newTodos.splice(index,1)
        setTodo(newTodos)
    }

    const handleEditTodo  = (index) =>{
        setNewTodo(todos[index])
        setEditIndex(index)
    }

    const handleUpdateTodo = () =>{
        if(newtodo.trim() !== ''){
            const newTodos = [...todos]
            newTodos[editIndex] = newtodo.trim()
            setTodo(newTodos)
            setNewTodo('')
            setEditIndex(null)
        }
    }




  return (
    <div>


<h1>
    NEw todo
</h1>

    
    <input type='text' placeholder='input todo' value={newtodo}  onChange={(e) => setNewTodo(e.target.value)}  />

    <button onClick={editIndex !== null ? handleUpdateTodo : handelAddtodo}  > 
    {editIndex !== null ? 'update Todo' : 'Add todo'}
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
        <li key={index} >
            {todo}
                <button onClick={() => handleDeleteTodo(index)}>
                            Delete
                        </button>

                        <button onClick={() => handleEditTodo(index)}>
                            Edit
                        </button>
            
        </li>
       
    )  )}
    
</ul>

    </div>


  )
}

export default TodoNew