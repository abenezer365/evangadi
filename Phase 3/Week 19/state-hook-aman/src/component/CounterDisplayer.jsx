import React, { Component } from 'react'

export default class CounterDisplayer extends Component {
  render() {
    return (
      <h1>
        Click counter : {this.props.count}
      </h1>
    )
  }
}
