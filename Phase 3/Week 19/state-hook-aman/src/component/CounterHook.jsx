import React, {useState} from 'react'

function CounterHook() {
    const [count,setCount] = useState(0)
    function reset() {
        setCount(()=> 0)
    }
    function adder(){
        setCount((prevState)=> prevState+1)
    }
    function substracter(){
        setCount((prevState)=> prevState-1)
    }


  return (
    <>
    <div className="container">
        <h1>{count}</h1>
        <div className='flex'> 

        <button  className='buttons' onClick={reset}>Reset</button>
        <button className='buttons' onClick={adder}>Add</button>
        <button className='buttons' onClick={substracter}>Subtract</button>
        </div>
    </div>
    </>
  )
}

export default CounterHook
