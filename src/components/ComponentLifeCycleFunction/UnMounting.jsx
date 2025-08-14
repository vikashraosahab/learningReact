import React from "react"
import Mounting from "./Mounting"
import Updataion from "./Updation"

export default function UnMounting () {
    const [counter, setCounter] = React.useState(0)
    // USEEFFECT HOOKS WITH THE RETURN () METHOD FOR UNMOUNTING 
    // THIS IS METHOD KNOWN AS CLEANUP FUNCTION USEEFFECT 
    React.useEffect(() => {
        let timer = setInterval(() => {
            setCounter((pre) => pre + 1)
        }, 1000)
        return () => {
            clearInterval(timer)
            console.log("Component is unmounted !")
        }
    }, [])
    return (
        <>
         <Mounting/>
         <Updataion counter={counter} setCounter={setCounter}/>
         <h1>UnMounting</h1>
        </>
    )
}