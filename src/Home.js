import { Component } from "react";
import './home.css';

class Home extends Component 
{
    // render return jsx
    render() {
        return(
            <div>
                <p className="test">This is a para in a home component</p>
                <button className="btn btn-primary">Click</button>
            </div>
        )
    }
}

export default Home;

