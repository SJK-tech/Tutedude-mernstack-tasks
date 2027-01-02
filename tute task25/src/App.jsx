import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const shoes = [{id:1, name:"Sneaker1", price:"40"},
  {id:2, name:"Sneaker 2", price:"40"},
  {id:3, name:"Sneaker 3", price:"50"},
  {id:4, name:"Sneaker 4", price:"20"},
  {id:5, name:"Sneaker 5", price:"80"},
  {id:6, name:"Sneaker 6", price:"100"},
  {id:7, name:"Sneaker 7", price:"90"}]

function App() {
  const [cart, setCart] = useState([])

  function addcart(shoe){
    if (cart.find(item => item.id==shoe.id)){
     setCart(cart.map((item)=>
      item.id === shoe.id ? { ...item, qty: item.qty + 1 } : item))
    }
    else{
    setCart([...cart, {...shoe, qty:1}])}
  }

  function removecart(id){
  setCart(cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter((item) => item.qty > 0)
  )
}
const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)



  return (
  <div className="container">
   <div className="shoecontainer">
   <h2>Shoes</h2>
   <div className='shoes'>
   {shoes.map((shoe)=>(
    <div className="shoe" key={shoe.id}>
      <h3>{shoe.name}</h3>
      <p>${shoe.price}</p>
      <button onClick= {()=>addcart(shoe)}>Add to cart</button>
    </div> 
  ))} </div>
      </div>


    <div className="cartcontainer">
    <h2>Cart</h2>
    {cart.map((item,index)=>(
      <p key={index}>{item.name} - {item.price} 
      <button onClick={()=>removecart(item.id)}>-</button>
      (Qty: {item.qty}) 
        <button onClick={()=>addcart(item)}>+</button>
      
      </p>
    )) }

    <h3>Total: ${total}</h3>
  </div>
  </div>

    
   
   )}

export default App
