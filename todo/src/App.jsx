import { useState } from 'react'
import './App.css'

function App() {
  const [storeTodos, setStoreTodos] = useState([ "HTML", "CSS" ]);
  const [userTypeInput, setUserTypeInput] = useState("");
  const [editItem, setEditItem] = useState("")

  const addTodo = () => {
    setStoreTodos((prev)=>[...prev, userTypeInput])
    setUserTypeInput("");
  };

  const deleteTodo =(deleteIt)=>{
    setStoreTodos((prev)=>prev.filter((e)=>e !== deleteIt))
  }

  const editBtn =()=>{

  }

  return (
    <div>
      <div>
        <input type="text" placeholder='Enter it' value={userTypeInput} onChange={(e)=>setUserTypeInput(e.target.value)}  />
        <button onClick={addTodo} >
        Add
        </button>
      </div>
      <div>
          {storeTodos.map((e)=>{
           return (
             <div key={e}>
              <ul>{e}</ul> 
           <button onClick={()=>deleteTodo(e)}>🗑️</button>
           <button onClick={editBtn}>📝</button>
            </div>
           )
          })}
      </div>

    </div>
  )
}

export default App
