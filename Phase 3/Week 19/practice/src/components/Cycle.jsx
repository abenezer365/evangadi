import React, { Component } from 'react'
import { Context } from './State';

export default class Cycle extends Component {
    constructor(){
        super();
        this.state = {
            count : 0,
            age: 0
        }
    }
    increment = () => {
        this.setState((prevState) => ({ count: prevState.count + 1}))
    }
    increment2 = () => {
        this.setState((prevState) => ({ age: prevState.age + 1}))
    }
    componentDidMount(){
        alert("The page use site cookies and data storage, Do you accept the term's")
    }
    componentDidUpdate(prevProps, prevState) {
        if (prevState.count !== this.state.count) {
            document.title = `Count: (${this.state.count})`;
        }
    }
    
    render() {
        const { name, age, thought } = this.context;
        return (
            <>
              <div>Username: {name}</div>
              <div>Age: {age}</div>
              <div>Thought: {thought}</div>
              <button onClick={this.increment}>Count: {this.state.count}</button>
              <button onClick={this.increment2}>Age: {this.state.age}</button>
            </>
          );
        }
}
