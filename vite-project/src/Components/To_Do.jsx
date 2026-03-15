import React, { useState } from 'react'
import './To_Do.css'
import Button from './Button'

const To_Do = () => {

  const [value, setTask] = useState("")
  const [todos, setTodos] = useState([])
  const [mom, setMom] = useState(false)
  const [editInd, setEditInd]=useState(null)
  const [editWord, setEditWord] = useState("")

  function addTodo(e){
    e.preventDefault()

    if(!value.trim()) return

    setMom(true)
    setTodos([...todos, value])
    setTask("")
  }
  const editTodoList = (i) => {
    setEditInd(i)
    setEditWord(todos[i])
  }
  const saveTodoList = (i) => {
    const save = [...todos]
    save[i] = editWord
    setTodos(save)
    setEditInd(null)
    setEditWord("")
   }
   const deleteTodoList = (index) => {
    const filteredTodoLists = todos.filter((h, i) => i !== index)
    setTodos(filteredTodoLists)
  
    if (filteredTodoLists.length === 0) {
      setMom(false)
    }
  }

  return (
    <div className="parent_count">
      <section className="parent">
        <article className="input">

          <input
            type="text"
            placeholder="Write..."
            value={value}
            onChange={(e) => setTask(e.target.value)}
          />

          <Button onClick={addTodo} text="Add" className="btn-add" />

          <div className='list-container'>
            {
              mom ? (
                <ul>
                  {todos.map((item, index)=> (
                    <li key={index}>
                      {editInd === index ? (
                <>
              <input
            value={editWord}
            onChange={(e) => setEditWord(e.target.value)}
            className="edit_input"
          />

          <Button
            onClick={() => saveTodoList(index)}
            text="Save"
            className="save_btn"
          />
        </>
      ) : (
        <>
          <span className="todo_word">{item}</span>

            <div className="todo_All">
              <Button onClick={() => editTodoList(index)} text="Edit"
               className="edit_btn"/>
             <Button onClick={() => deleteTodoList(index)} text="Delete"
             className="delete_btn"/>
              </div>
        </>
      )} </li>
 ))}
                </ul>
              ) : <p>No Task yet</p>
            }
          </div>

        </article>
      </section>
    </div>
  )
}

export default To_Do