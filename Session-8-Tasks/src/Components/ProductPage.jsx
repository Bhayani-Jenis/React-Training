import { useContext } from 'react'
import ProductCard from './ProductCard'
import '../css/ProductPage.css'
import { ProductContext } from '../Context/ProductProvider'
import Navbar from './Navbar'
import CartProducts from './CartProducts'
import Footer from './Footer'
const ProductPage = () => {
    const { data, cart } = useContext(ProductContext)

    return (
        <div className='main-container'>
            <Navbar />

            <div className='productContainer'>
                <div className="allproduct">
                    {
                        data.map((product) => (
                            <ProductCard product={product} key={product.id} />
                        ))
                    }
                </div>
                {cart.length != 0 && <CartProducts />}
            </div>

            <Footer />

        </div>
    )
}

export default ProductPage
