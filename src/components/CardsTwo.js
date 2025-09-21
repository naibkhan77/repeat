import  { Component } from 'react';

export default class Card extends Component {
    constructor(props){
        super(props)
    }
    render() {
        const style = {
            color: "blue", 
            background: "yellow"
        }
        return(
            <div>
                <p style={style} >{this.props.title}</p>
                <button>{this.props.button}</button>
            </div>
        )
    }
}