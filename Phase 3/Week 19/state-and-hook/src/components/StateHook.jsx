import React, { useState, createContext } from 'react'
import Homework from './Homework'
    // useContext exercise
  export  const CountData = createContext()
  console.log(CountData)
function StateHook() {
    

    const [count, setCount] = useState(0)
    function increment(){
        setCount((prevState)=> (prevState +1) )
    }
    function decrement(){
        setCount((prevState)=> (prevState -1) )
    }
    function reset(){
        setCount(()=> 0 )
    }
  return (
    <>
        <CountData.Provider value={count}>
                <div className="counter-container">
                    <div className="counter-value" id="value">{count}</div>
                    <div className="button-group">
                    <button className="btn reset" onClick={reset}>Reset</button>
                    <button className="btn increment" onClick={increment}>Increment</button>
                    <button className="btn decrement" onClick={decrement}>Decrement</button>
                    </div>
                </div>
            <h1 className='bg'>useContext - useReducer - useRef</h1>
            <Homework />
        </CountData.Provider>
    </>
  )
}

export default StateHook
