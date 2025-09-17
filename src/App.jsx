
import { useState } from 'react'
import './App.css'

function App() {
const[color,setcolor]=useState("navy")
  return (
    <>
      <div className='w-full h-screen duration-200'style={{backgroundColor:color}}>
      <div className='fixed flex flexwrap justify-center bottom-12 insert-x-0 px-2'>
      <div className='flex flexwrap justify-center gap-5 shadow-lg bg-white px-3 py-2 rounded-3xl'>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"red"}}
      onClick={()=>setcolor("red")}>RED</button>
      <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
      style={{backgroundColor:"yellow"}}
      onClick={()=>setcolor("yellow")}>YELLOW</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"blue"}}
      onClick={()=>setcolor("blue")}>BLUE</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"green"}}
      onClick={()=>setcolor("green")}>GREEN</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"pink"}}
      onClick={()=>setcolor("pink")}>PINK</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"orange"}}
      onClick={()=>setcolor("orange")}>ORANGE</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"black"}}
      onClick={()=>setcolor("black")}>BLACK</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"olive"}}
      onClick={()=>setcolor("olive")}>OLIVE</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"skyblue"}}
      onClick={()=>setcolor("skyblue")}>SKYBLUE</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"gray"}}
      onClick={()=>setcolor("gray")}>GRAY</button>
      <button className='outline-none px-4 py-1 rounded-fulltext-white shadow-lg'
      style={{backgroundColor:"gold"}}
      onClick={()=>setcolor("gold")}>GOLDEN</button>
      </div>
      </div>
      </div>
    </>
  )
}

export default App
