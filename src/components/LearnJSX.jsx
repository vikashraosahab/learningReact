import { Component } from "react";
import "./JSX.css" // IMPORT CSS FILE 

class JSX extends Component {
    render () {
        // COMPONENTS FROM THE OUTSIDE 
        const element = (
            <ul>
                <li>Mango</li>
                <li>Banana</li>
                <li>Guava</li>
                <li>Leeche</li>
            </ul>
        )
        let userName = "Vikash Yadav"
        let isLogged = true
        return (
            <div>
              <h2 style={{backgroundColor:"red",color:"green"}}>Username : {userName}</h2>
              <h1 className="abc">Namaste from JSX syntax</h1>
              {element}
              {
                isLogged ? <p> Yes User is logged now !</p> : <p>Please log in</p>
              }
              {isLogged && <p>Hello {userName}</p>}
            </div>
        )
    }
}

export default JSX