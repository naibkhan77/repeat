
import React, { Component } from 'react';

// import {Button} from 'semantic-ui' // using npm installed semantic ui 

export default class Card extends Component {
    constructor(props) {
        super(props)
        // constructor(props) → special method for initializing state or binding methods.
        // super(props) → lets React’s parent Component class properly initialize this.props.

    }
    // render return jsx 
    render() {
        // this props is basically object users create this 
        console.log(this.props.name) 
        return (
            <React.Fragment>
                <div className="ui card">
                    <div className="image">
                        <img src={this.props.img} />
                    </div>
                    <div className="content">
                        <a className="header">{this.props.name}</a>
                        <div className="meta">
                            <span className="date">{this.props.join}</span>
                        </div>
                        <div className="description">
                            {this.props.description}
                        </div>
                    </div>
                    <div className="extra content">
                        <a>
                            <i className="user icon"></i>
                            {this.props.noOfFriends} Friends
                        </a>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

