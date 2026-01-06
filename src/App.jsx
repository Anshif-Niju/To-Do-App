import { useState } from 'react'
import './App.css'

function App() {

const [toDos,setToDos]=useState([])
const [toDo,setToDo]=useState("")


const deleteTodo=(obj)=>{
setToDos(toDos.filter(todo=>todo.id!==obj))
}



  return (
    <>
     <div className="app">

      <div className="mainHeading">
        <h1>To Do List</h1>
      </div>

      <div className="subHeading">
        <br />
        <h2>Make It Happen 🌝 </h2>
      </div>

      <div className="input">
        <input vlaue={toDo} onChange={(e)=>setToDo(e.target.value)} type="text" placeholder="🖊️ Add item..." />
        <i onClick={()=>setToDos([...toDos,{id:Date.now(),text:toDo,status:false}])} className="fas fa-plus"></i>
      </div>
{

toDos.map((obj)=>{

     return obj.status?null:(
      
     <div className="todos">
        <div className="todo">
          <div className="left">
            <input  value={obj.status} type="checkbox" name="" id="" />
            {
              console.log(obj)
            }
            <p>{obj.text}</p>
          </div>
          <div className="right">
            <i onClick={()=>deleteTodo(obj.id)} className="fas fa-times"></i>
          </div>
        </div>
      </div>

     )


})

}



    </div>
    </>
  )
}

export default App
