import { useState, useCallback, useEffect, useRef} from 'react'


function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")


  //useRef hook
  const passwordRef  = useRef(null)

  const passwordGenerator = useCallback(() =>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str+="0123456789"
    if(char) str+="!@#$%^&*(){}<>~"

    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random()* str.length)
      pass += str.charAt(index)
    }

    setPassword(pass)

  },[length,numberAllowed,char,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current.select();
    passwordRef.current?.setSelecttionRange(0,99);
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,char,passwordGenerator])
  return (
    <>

  
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700'> 
     <h1 className='text-xl text-center text-white my-4'>Password Generator</h1>
     
     <div className='flex shadow rounded-lg overflow-hidden mb-4'>

     
      <input
      value={password}
      type="text"
      placeholder='password'
      readOnly
      className="w-full outline-none py-1 px-3"
      ref={passwordRef}
      />
      <button
      onClick={copyPasswordToClipboard}
       className='bg-blue-400 outline-none py-2 px-3'>Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input 
          type="range"
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e)=>{
            setLength(e.target.value)
          }}
            />
          <label>length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input
           type="checkbox"
           defaultChecked={numberAllowed}
           id='numberInput'
           onChange={()=>{
            setNumberAllowed(prev=> !prev )
             
           }}
           />
           <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className='flex items-center gap-x-1' >
          <input
           type="checkbox"
            id="charInput" 
            defaultChecked={char}
            onChange={()=>{
              setChar(prev=> ! prev)
            }}

            />
            <label htmlFor="charInput">Charachters</label>
        </div>
      </div>
      </div>
       

    
    </>
  )
}

export default App
