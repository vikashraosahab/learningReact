import {useState} from 'react'
export default function Component () {
    let [count, setCounter] = useState (0)
    return (
      <>
       <button onClick={()=>setCounter(count + 1)}>Increment</button>
       <h1>{count}</h1>
      </>
    )
}