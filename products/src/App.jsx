import { useState } from 'react'

import './App.css'

const App=()=> {
  const [count, setCount] = useState(0)
 
 const onClick=()=>{
   setCount(count+1)
   console.log(count)
 }
 const onClickDec=()=>{
   setCount(count-1)
   console.log(count)
 }

  return <div className="app">
    <h1>hai</h1>
    <h1>Welcome</h1>
    <p>Product1</p>
    <button className='button' onClick={onClick}>Add to cart</button>
    <button className='button' onClick={onClickDec}>Remove from Cart</button>
     <p>Product2</p>
    <button className='button' onClick={onClick} >Add to cart</button>
    <button className='button' onClick={onClickDec}>Remove from Cart</button>
     <p>Product3</p>
    <button className='button' onClick={onClick}>Add to cart</button>
    <button className='button' onClick={onClickDec}>Remove from Cart</button>
     <p>Product4</p>
    <button className='button' onClick={onClick} >Add to cart</button>
    <button className='button' onClick={onClickDec}>Remove from Cart</button>
    <h1>Cart {count}</h1>
  </div>
    
}
export default App
