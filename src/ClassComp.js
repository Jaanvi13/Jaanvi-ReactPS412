import React, { Component } from "react";

class MyClass extends Component{
    constructor(){
        super()
        // this.name='Jaanvi';
        // this.city='Pune';  

        this.state={name:'Jaanvi',city:'Pune'}
    }

    change=()=>{
        this.setState({name:'Manish'})
    }

    render(){
        return(
            <>
                <h1>Good Morning..!!</h1>
                <p>Student name is {this.state.name}</p>
                <p>City: {this.state.city}</p>

                <button onClick={this.change}>Change</button>
            </>
        )
    }
}

export default MyClass;