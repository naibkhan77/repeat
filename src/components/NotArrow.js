import { Component } from "react";

export default class NotArrow extends Component {
    constructor() {
        super();
      
        this.state = {
            id: 0
        }
        // bind "this" once in constructor 
        // this.change = this.change.bind(this);
    }
    render() {
        function change() {
            this.setState({
                id: 100
            })
        }
        return(
            <div>
                <h1>{this.state.id}</h1>
                <button onClick={change}>Click</button>
            </div>
        )
    }
}