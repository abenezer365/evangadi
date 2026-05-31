import React, {useEffect, useState} from 'react'

function CounterHook() {
    const [count,setCount] = useState(0)
    function reset() {
        setCount(()=> 0)
    }
    function adder(){
        setCount((prevState)=> prevState+1)
    }


    useEffect(()=>{alert("Component Mounted!")},[])
    useEffect(()=>{document.title = `Count : ${count}`},[count])


  return (
    <>
    <div className="container">
        <h1>{count}</h1>
        <div className='flex'> 
        <button onClick={adder}>Increment</button>
        </div>
    </div>
    </>
  )
}

export default CounterHook
