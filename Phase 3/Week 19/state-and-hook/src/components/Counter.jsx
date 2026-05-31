import React, { Component } from 'react'
import Displayer from './Displayer'
import EvenCounter from './EvenCounter';
export default class Counter extends Component {
    constructor(){
        super();
        this.state = {
            count : 0
        }
    }
    
    increment = () => {
        this.setState((prevState) => ({
            count: prevState.count + 1
          }));
      };

    render() {
        return (
            <>  
                <div className='container wrap-left'>
                    <h1>Counter Value: {this.state.count}</h1>
                    <Displayer count={this.state.count} />
                    <EvenCounter count={this.state.count}/>
                    <br />
                    <button onClick={this.increment}> Click me to increment </button>
                </div>

            </>
        )
  }
}
