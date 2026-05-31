import React from 'react'

export default function Singlefood(props) {
  return (
    <div className="single-food">
        <div className="img">
          <img src={props.img} />
        </div>
        <div className="title-price">
          <h3>{props.title}</h3>
          <p>{props.price}</p>
        </div>
        <div className="food-desc">{props.desc}
        </div>
      </div>
  )
}
