import { createContext, useState } from 'react'
import './Product.css'
import Cart from './Cart.jsx'
// export const myContext = createContext();
// import{ myContext } from './cartContext.jsx'

function Product() {

    const shoesData = [
        {
            id: 1,
            image: "/images/shoes.jpg",
            name: "Bacca Bucci",
            price: 2999

        },
        {
            id: 2,
            image: "/images/shoes11.jpg",
            name: "Campus",
            price: 1299
        },
        {
            id: 3,
            image: "/images/shoes3.jpg",
            name: "Bacca Bucci",
            price: 1899
        },
        {
            id: 4,
            image: "/images/shoes4.jpg",
            name: "Nike",
            price: 2200
        },
        {
            id: 5,
            image: "/images/shoes5.jpg",
            name: "Sparx",
            price: 2100
        },
        {
            id: 6,
            image: "/images/shoes6.jpg",
            name: "Lancer",
            price: 1499
        },
        {
            id: 7,
            image: "/images/shoes7.jpg",
            name: "Campus",
            price: 1849
        },
        {
            id: 8,
            image: "/images/shoes8.jpg",
            name: "Addidas",
            price: 1999
        },
        {
            id: 9,
            image: "/images/shoes9.jpg",
            name: "Bruton",
            price: 1300
        },
        {
            id: 10,
            image: "/images/shoes10.jpg",
            name: "Boldfit",
            price: 1499
        },
    ]

    const [cart, setCart] = useState([]);
    function addToCart(shoe) {
        const existingItem = cart.find(item => item.id === shoe.id);
        if (existingItem) {
            setCart(
                cart.map(item =>{
                    if(item.id === shoe.id){
                        return { ...item, quantity: item.quantity + 1 }
                    }
                    else{    
                        return item
                    }
            }));
        } 
        else {
            setCart([...cart, { ...shoe, quantity: 1 }]);
        }
    }
    const increaseQuantity =(shoeId) => {
        setCart(
            cart.map(item =>{
          if(item.id === shoeId){
            return { ...item, quantity: item.quantity + 1 }
          }
          else{
           return item
          }
        })
        )
    }

    const reduceQuantity = (shoeId) => {
    setCart(
      cart.map(item =>{
          if(item.id === shoeId){
            return { ...item, quantity: item.quantity - 1 }
          }
          else{
           return item
          }
        })
        .filter(item => item.quantity > 0)
    );
  };
    return (
        <div className='container'>
            <div className='product_container'>
                <h1>Available Shoes</h1>
                <div className='cards'>
                    {shoesData.map(shoe => (
                        <div className="shoe_card" key={shoe.id}>
                            <img src={shoe.image} alt={shoe.name} />
                            <h4>{shoe.name}</h4>
                            <p>₹{shoe.price}</p>
                            <button onClick={() => addToCart(shoe)}>
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className='cart'>
                <h1>Cart</h1>
                {cart.length === 0 && <h3>Cart Is Empty</h3>}
                {cart.map(item => (
                    <div className='cart_items'>
                        <img src={item.image} alt="inf" />
                        <span>{item.name}</span>
                        <span>₹{item.price * item.quantity}</span>
                        <span> <button onClick={()=>increaseQuantity(item.id)}>+</button>{item.quantity} <button onClick={()=>reduceQuantity(item.id)}>-</button></span>
                    </div>
                ))}
                <h2>
                    Total Amount : ₹{cart.reduce((total, item) => total + item.price * item.quantity, 0)}

                </h2>
            </div>

        </div>
    )
}

export default Product