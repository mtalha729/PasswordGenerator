import { useState , useCallback , useEffect , useRef} from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberallowed, setnumberallowed] = useState(false)
  const [charAllowed, setcharAllowed]= useState(false)
  const [password, setPassword] = useState("")
  const passwordref= useRef(null)

  const passwordgenerator = useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberallowed) str+="123456789"
    if(charAllowed) str+="!@#$%^&*()_+{}~"
    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random()* str.length +1)
      pass += str.charAt(char)
      
    }
    setPassword(pass)
  } , [length, numberallowed , charAllowed , setPassword])

  const copytoclipboard = useCallback(()=>{
    passwordref.current?.select()
    passwordref.current?.setSelectionRange(0, 99)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(()=>{
    passwordgenerator()
  }, [length, numberallowed, charAllowed, passwordgenerator])

  return (
    <>
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800'>
      <h1 className='text-white text-center'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" 
        value={password}
        className='outline-none w-full py-1 px-3' 
        placeholder='Password'
        readOnly
        ref={passwordref}

        
        
        />
        <button 
        onClick={copytoclipboard}
        className='outline-non bg-blue-700 text-white px-3 py-0.5 shrink-0'>Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range"
           min={6}
           max={100}
           value={length} 
           className='cursor-pointer'
           onChange={(e)=>{setlength(e.target.value)}}
          />
          <label>Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={numberallowed}
          id='numberinput'
          onChange={()=>{
            setnumberallowed((prev) => !prev);
          }}
          />
          <label htmlFor="">Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={charAllowed}
          id='numberinput'
          onChange={()=>{
            setcharAllowed((prev) => !prev);
          }}
          />
          <label htmlFor="">Characters</label>
        </div>


      </div>
     </div>
    </>
  )
}

export default App

