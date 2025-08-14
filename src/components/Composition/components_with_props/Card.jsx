import Btn from "./Button";

export default function Card ({title}) {
    return (
        <div>
          <h2>{title}</h2>
          <Btn label="Click Me" onClick={()=>alert("This alert message")} className={{border:'none',backgroundColor:'yellow'}} />
        </div>
    )
}