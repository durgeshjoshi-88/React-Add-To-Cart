import React from 'react'
import Navbar from './Components/Navbar'
import Product from './Components/Product'
import Cart from './Components/Cart'

function App() {
  return (
    <div>
      <link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
/>
      <Navbar/>
      <Product/>
      {/* <Cart/> */}
    </div>
  )
}

export default App