import React, { Component } from 'react'
import Singlefood from './Singlefood/Singlefood'
import './Main.css'
import data from './data'

export default class Main extends Component {
  render() {
    return (
        <>
            <div className="all-container">
            
                <header className="title">
                <h1>Evangadi Menu</h1>
                </header>

                <div className="foods-container">
                    {data.map((food,i)=>{
                        return(

                            <Singlefood key={food.id}
                            title= {food.title}
                            category= {food.category}
                            price= {food.price}
                            img= {food.img}
                            desc={food.desc}
                            />
                        )
                    })}
                </div>
            </div>
        </>
    )
  }
}
