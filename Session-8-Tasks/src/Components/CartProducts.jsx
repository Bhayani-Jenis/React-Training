import React, { useContext } from 'react'
import { ProductContext } from '../Context/ProductProvider'
import ProductCard from './ProductCard'

const CartProducts = () => {
    const { cart } = useContext(ProductContext)

    return (
        <div className='cartProducts'>
            <h3>Cart Items</h3>
            {cart.map((x) => (
                <ProductCard product={x} key={x.id} />
            ))}
        </div>
    )
}

export default CartProducts
