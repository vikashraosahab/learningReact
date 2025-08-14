import Panels from "./Panel"
import Btn from "../components_with_props/Button"
export default function Home () {
    return (
        <Panels>
            <h1>This is Panel</h1>
            <p>Hello my pannel</p>
            <Btn label="Click Me" onClick={()=>alert("This is button")}/>
        </Panels>
    )
}