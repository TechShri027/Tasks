import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

function App() {
  const [task, setTask] = useState("")
  const [list, setList]=useState([])

  const handleChange=(e)=>{
    setTask(e.target.value)
console.log(task)
  }

  useEffect(() => {
    const getItem=JSON.parse(localStorage.getItem("tasks")) || []
    setList(getItem)
  }, [])
  

  const handleSubmit=(e)=>{
    e.preventDefault()
    if(!task.trim()) return
    const updatedData=[...list, task]
    localStorage.setItem("tasks", JSON.stringify(updatedData))
    setList(updatedData)
    setTask("")

  }

  const handleEdit=(idx)=>{
    setTask(list[idx])
    const updated=list.filter((_,i)=>i!==idx )
    setList(updated)
    localStorage.setItem("tasks", JSON.stringify(updated))
  }

  const handleDelete=(idx)=>{
    const deleted=list.filter((_, i)=>i!==idx)
    setList(deleted)
    localStorage.setItem("tasks", JSON.stringify(deleted))
    
  }
  return (
   <div className='flex items-center justify-center min-h-screen'>
<div className='bg-gray-500  w-[400px] h-[400px] shadow-[0_4px_12px_rgba(0,0,0,0.2)]'>
      <form className='flex flex-col gap-8 items-center' onSubmit={handleSubmit}>
        <h1 className='text-pink-400 mt-4 font-bold'>TODO-LIST</h1>
        <div className='flex justify-center'>
        <input className='bg-pink-200 w-60 outline-none border-none text-xs h-7 p-2' type="text" placeholder='Write here...'  value={task} onChange={handleChange} />
        <button className='bg-pink-700 text-white w-20 cursor-pointer' type='submit'>Add task</button>
</div>
      </form>
<div className='m-10  w-[300px] h-60 flex flex-col overflow-auto'>
  <ul className='flex flex-col gap-5  '>
 {list.map((task, index)=>{
return(
  
<li className='h-7 bg-amber-300 flex justify-between pl-4' key={index}>{task}
  <span>
<button className='cursor-pointer pr-2' onClick={()=>{handleEdit(index)}}><FaEdit /></button>
  <button className='cursor-pointer pr-3' onClick={()=>{handleDelete(index)}}><MdDelete /></button>
  </span>
 
 
 
</li>
        )
      })}
  </ul>
</div>
     

            </div>
   </div>
    
  )
}

export default App
