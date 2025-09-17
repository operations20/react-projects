import { useState } from 'react'

function App() {
  const [color, setcolor] = useState("gray")

  return (
    <>
      <div className={`h-screen w-full duration-200 bg-${color}-500`}>
          </div>
  <div className='fixed flex flex-wrap justify-center bottom-12 left-1/2 -translate-x-1/2 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button onClick={()=>setcolor("red")} className='h-10 w-10 rounded-full bg-red-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("blue")} className='h-10 w-10 rounded-full bg-blue-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("green")} className='h-10 w-10 rounded-full bg-green-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("yellow")} className='h-10 w-10 rounded-full bg-yellow-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("purple")} className='h-10 w-10 rounded-full bg-purple-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("pink")} className='h-10 w-10 rounded-full bg-pink-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("indigo")} className='h-10 w-10 rounded-full bg-indigo-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("gray")} className='h-10 w-10 rounded-full bg-gray-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("amber")} className='h-10 w-10 rounded-full bg-amber-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("lime")} className='h-10 w-10 rounded-full bg-lime-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("teal")} className='h-10 w-10 rounded-full bg-teal-500 border-4 border-white hover:scale-130 duration-200'></button>
          <button onClick={()=>setcolor("cyan")} className='h-10 w-10 rounded-full bg-cyan-500 border-4 border-white hover:scale-130 duration-200'></button>
        </div>  
      </div>    
      </>
  )
}

export default App
