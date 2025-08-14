import RenderingProps from "./RenderingProps";

export default function Home () {
    return <RenderingProps render = {({x,y})=>{
        return <h1>Render props {x} {y}</h1>
    }}/> 
}