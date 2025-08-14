import React from "react"

export default function Mounting () {
    // USEFFECT HOOKS WITH THE EMPTY ARRAY AS EMPTY DEPENDENCY FOR MOUNTING 
    React.useEffect(()=>{
        console.log("Component is mounted !")
    },[]) // THIS WILL RUN ONLY ONCE WHEN THE COMPONENT IS MOUNTED
    return (
        <>
          <h1>Mounting</h1>
        </>
    )
}