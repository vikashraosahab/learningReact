import {useState,useEffect, useCallback, use} from 'react' 

export default function UseCallBackHook () {
    const [data,setData] = useState (0)
    const [counter,setCounter] = useState (0)
    function handleClick () {
         setData((prevData)=> prevData + 1)
         alert (data)
    }
    const handleCounter = ()=>{
        setTimeout (()=>{
            setCounter((prevData)=> prevData + 1)
        },10)
    }
    useCallback (()=>{handleCounter()},[counter])
    return (
        <>
          <h1>
             <button onClick = {handleClick}>Button</button>
             <button onClick = {handleCounter}>counter</button>
             {data}
             <h1>Counter : {counter}</h1>
          </h1>
        </>
    )
}