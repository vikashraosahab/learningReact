import React from 'react';
export default class UpdateMountExample extends React.Component {
    constructor (props) {
        super(props) 
        this.state = {
            counter : 0
        }
        console.log("Constructor is callled !", this.props.name)
    }
    componentDidMount () {
      console.log ("Component is mounted !",this.props.name);
    }

    componentDidUpdate (prevProps,prevState) {
        console.log("Component is updated !", this.props.counter)
    }

    render () {
        this.Add = ()=>{
            
        }
        return (
            <div>
                <h1>{this.props.counter}</h1>
                <button onClick = {this.Add}>Increment </button>
            </div>
        )
    }
}