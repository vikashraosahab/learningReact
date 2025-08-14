import { Component } from "react";

// CLASS COMPONENTS 
export default class Counter extends Component {
   constructor () {
    super ()
    this.state = {
        counter:0
    }
   }
  
   toggle = ()=>{
    this.setState((prevState)=>({
        counter:prevState.counter + 1
    }))
   }
   render () {
    return (
        <>
         <button onClick={this.toggle} style={{textAlign:"center"}}>Increment the value</button>
         <h2>{this.state.counter}</h2>
        </>
    )
   }
}