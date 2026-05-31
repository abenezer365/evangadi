import React, { useEffect, useState, useRef } from 'react'

function EffectHook() {
    const [count, setCount] = useState(0)
    function increment() {
        setCount((prevState) => prevState + 1)
    }
    useEffect(() => {
        alert(" Component mounted")
    }, [])

    useEffect(() => {
        document.title = `Count: ${count}`
       }, [count])

  return (
    <>
        <div className="counter-container">
            <div className="counter-value" id="value">{count}</div>
            <br />
            <button className="btn increment" onClick={increment}>Click me</button>
            <div className="button-group">
            </div>
        </div>
    </>
  )
}

export default EffectHook
