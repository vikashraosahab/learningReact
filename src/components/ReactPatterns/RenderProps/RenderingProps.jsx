import React from 'react';
export default function RenderingProps ({render}) {
    const [value,setvalue] = React.useState({x:0,y:0})
    const handlingMouseMove = (e)=>{
         setvalue({x:e.clientX,y:e.clientY})
         console.log(e.clientX,e.clientY)
    }
    return (
        <div onMouseMove={handlingMouseMove}>
            {render(value)}
        </div>
    )
}