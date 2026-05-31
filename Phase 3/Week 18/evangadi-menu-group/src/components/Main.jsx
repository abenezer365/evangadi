import Singlefood from './Singlefood'
import Foods from '../assets/data'

function Main() {
  return (
    <>
      <div className="all-container">
   
    <header className="title">
      <h1>Evangadi Menu</h1>
      <div></div>
    </header>
    <div className="foods-container">
        {
            Foods.map(function(food){
                return (
                    <>
                        <Singlefood title={food.title} 
                        img={food.img} 
                        desc ={food.desc} 
                        price={food.price}/>
                    </>
                )
                
                
            })
        }
    </div>
   
  </div>
    </>
  )
}

export default Main