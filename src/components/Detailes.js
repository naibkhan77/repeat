import { Component } from 'react'

export default class Detailes extends Component {
    constructor(props) {
        super(props)
    }
    render() {
        // conditional rendering
        const t = 101;
        return (
            <div>
                {(t > 100) && <p>test...</p>}
                {/* {t === 100 ? <p> {this.props.para} </p> : <p></p>} */}
                <button>{this.props.buttonText}</button>
            </div>
        )
    }
}
