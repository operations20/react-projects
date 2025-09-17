import { useState , useCallback, useEffect , useRef, } from 'react'

function App() {
  const [length, setlength] = useState(8)
  const [numberallowed ,setnumberallowed] = useState(false)
  const [characterallowed ,setcharacterallowed] = useState(false)
  const [password, setpassword] = useState("")
  const passwordref = useRef(null)

  const passwordgenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberallowed){
      str += "0123456789"
    }
    if(characterallowed){
      str += "!@#$%^&*()_+"
    }
    for(let i=1;i<=length;i++){
      let char = Math.floor(Math.random()*str.length + 1)
      pass += str.charAt(char)
    }
    setpassword(pass) 
    console.log(pass)
  },[length,numberallowed,characterallowed,setpassword])

  const copypassword = useCallback(()=>{  
    window.navigator.clipboard.writeText(password)
    passwordref.current?.select()
  },[[password]])

  useEffect(()=>{
    passwordgenerator()
  },[length,numberallowed,characterallowed,setpassword,passwordgenerator])

  return (
    <>
    <div className="w-full max-w-md mx-auto shadow-lg rounded-2xl px-6 py-8 my-10 text-white bg-gradient-to-br from-gray-800 to-gray-600 border border-gray-500">
      <h1 className="text-3xl font-extrabold text-center mb-6 tracking-wide text-blue-400 drop-shadow">Password Generator</h1>
      <div className="flex flex-col sm:flex-row items-center shadow-lg rounded-xl overflow-hidden mb-6 bg-gray-900/70">
        <input type="text" value={password} className="outline-none w-full py-3 px-4 text-lg bg-gray-800 text-blue-300 font-mono" placeholder="password" readOnly ref={passwordref} />
        <button onClick={copypassword} className="bg-blue-600 text-white px-5 py-2 sm:py-0 sm:px-4 font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-200">Copy</button>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
        <div className="flex flex-col items-center gap-2 w-full sm:w-auto">
          <label className="font-medium text-gray-300">Length: <span className="text-blue-400 font-bold">{length}</span></label>
          <input type="range" min="4" max="20" value={length} onChange={(e)=>{setlength(e.target.value)}} className="cursor-pointer w-full accent-blue-500" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input type="checkbox" checked={numberallowed} onChange={()=>{setnumberallowed((prev)=> !prev)}} className="cursor-pointer accent-blue-500" id="numbers" />
          <label htmlFor="numbers" className="font-medium text-gray-300">Numbers</label>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input type="checkbox" checked={characterallowed} onChange={()=>{setcharacterallowed((prev)=> !prev)}} className="cursor-pointer accent-blue-500" id="special" />
          <label htmlFor="special" className="font-medium text-gray-300">Special Characters</label>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-gray-400">Made with <span className="text-pink-400">♥</span> using React & Tailwind CSS</div>
    </div>
    </>   
  ) 
}

export default App
