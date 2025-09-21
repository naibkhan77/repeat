import { Component } from "react";

export default class ShowHide extends Component {
    // inside the state we need a constructor and super 
    constructor() {
        super();
        this.state = {
            label: "hide"
        }

    }

    toggle = () => {
        this.setState({
            label: this.state.label === "hide" ? "show" : "hide"
        })
    }

    render() {
        return (
            <div>
                {/* ternory operator here */}
                {this.state.label === "show" ? (
                    <h1>Some text that needs to be a longer text</h1>
                ) : null}

                <button onClick={this.toggle}>{this.state.label} </button>
            </div>
        )
    }
}