import {useState} from 'react'

export default function UseStateHook () {
    const [count,setCount] = useState (0)
    const eventHandling = (e) =>{
        setCount ((prevState)=> prevState + 1)
    }
    return (
        <>
          <h1>Counter : {count}</h1>
          <button onClick = {eventHandling}>Incrementing</button>
        </>
    )
}