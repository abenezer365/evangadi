import React, { Component } from 'react'


export default class Displayer extends Component {
    
    render() {
        const {count} = this.props
        return (
            <>
               <h1>Click counter: {count}</h1>
            </>
        ) 
  }
}
