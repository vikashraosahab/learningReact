import { Component } from "react";

class MountExample extends Component {
    constructor(props) {
        super (props);
        this.state = {counter:0}
        console.log("Constructor is called !",this.props.name)
    }
    componentDidMount () {
        console.log("Component is mounted !", this.props.name);
        this.setState({counter:this.props.counter + 1});
    }
    render () {
        return (
            <div>
                <h1>{this.props.name}</h1>
                <h2>Counter : {this.props.counter}</h2>
            </div>
        )
    }
}
export default MountExample