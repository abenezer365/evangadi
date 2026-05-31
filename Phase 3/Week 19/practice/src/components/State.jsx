import React, { Component, createContext } from 'react'
import Cycle from './Cycle';

export const Context = createContext()

export default class State extends Component {
    constructor(){
        super();
        this.state = {
            count:0,
            name : "Abenezer",
            age : "16 YO",
            tought : "Am going to break the curse!"
        }
    }
    render() {   
    return (
      <> 
        <Context.Provider value={this.state}>
              <Cycle />
         </Context.Provider>
        <div style={{textAlign:"center"}}>
            <h1>Class based state's</h1>
            <div>{this.state.name}</div>
            <div>{this.state.age}</div>
        </div>
      </>
    )
}
}
