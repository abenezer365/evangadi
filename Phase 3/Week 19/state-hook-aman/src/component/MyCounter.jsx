import React, { Component } from 'react'
import CounterDisplayer from './CounterDisplayer'
import EvenCounterDisplayer from './EvenCounterDisplayer';

export default class MyCounter extends Component {
    constructor(){
        super();
        this.state = {
            count : 0
        }
    }
    allClicksCounter = () => {
        this.setState(state => ({ count: state.count + 1 }));
    }
  render() {
    return (
      <>
        <h1>Count:{this.state.count}</h1>
        <CounterDisplayer count={this.state.count}/>
        <EvenCounterDisplayer count={this.state.count}/>
        <button className='center' onClick={this.allClicksCounter} >Count</button>
      </>
    )
  }
}
