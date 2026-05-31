import React, { Component } from 'react'

export default class EvenCounterDisplayer extends Component {
  render() {
    const {count}= this.props
    return (
      <>
         <h1> Even counter : {count % 2===0 ?  count : count-1} </h1>
      </>
    )
  }
}
