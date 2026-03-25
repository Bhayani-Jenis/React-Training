import React, { useContext } from 'react'
import '../css/ProductCard.css'
import { ProductContext } from '../Context/ProductProvider'

const ProductCard = ({ product }) => {
  const { cart, setCart } = useContext(ProductContext)

  return (
    <div className='productcard'>
      <img src={product.thumbnail} alt="" className='img'/>
      <h3>{product.title}</h3>
      <h5>category:{product.category}</h5>
      <p>Price:{`$${product.price}`}</p>
      <h6>Rating:{product.rating}</h6>
      <button className='cartbtn'
        disabled={cart.includes(product)}
        onClick={() => setCart(prev => [...prev, product])}>
        Add To Cart
      </button>
    </div>
  )
}

export default ProductCard




