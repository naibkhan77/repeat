import { Component } from "react";
import Images from './Images'
import Detailes from "./Detailes";



export default class App extends Component {
    render() {
        return (
            <div>
                <Images 
                    url="https://randomuser.me/portraits/men/19.jpg"
                />
                <Detailes 
                    para="This is class components"
                    buttonText="Okey"
                />
            </div>
        )
    }
}