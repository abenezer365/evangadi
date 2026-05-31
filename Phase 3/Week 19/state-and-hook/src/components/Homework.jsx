import React, { useContext } from 'react'
import {CountData} from './StateHook'

function Homework() {
    const value = useContext(CountData)
  return (
    <>

    <div className="hw">
      <pre>This is data consumed by useContext  </pre>
      <h2 className='center'>{value}</h2>
      </div>
    </>
  )
}

export default Homework