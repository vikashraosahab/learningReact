import React,{useState,useEffect} from "react"

export default function Updataion ({counter,setCounter}) {
    // USEFFECT HOOKS 
    useEffect(()=>{
       console.log("Component is updated !",counter)
    },[counter]) // THIS WILL RUN WHEN THE COMPONENT IS MOUNTED AND WHEN THE COUNTER CHANGES
  return (
    <div>
        <h1>Updation</h1>
        <p>Counter : {counter}</p>
        <button onClick={()=>{setCounter(counter + 1)}}> Update</button>
    </div>
  )
}