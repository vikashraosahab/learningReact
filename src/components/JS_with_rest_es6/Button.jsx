import ButtonComponent from "./Button_components";

export default function Button () {
    return <ButtonComponent label="click me" onClick = {()=>alert("Hello,World")} className="abc" />
}