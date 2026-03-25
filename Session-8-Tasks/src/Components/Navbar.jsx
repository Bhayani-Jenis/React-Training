import React, { useContext } from 'react'
import { ProductContext } from '../Context/ProductProvider'

const Navbar = () => {
    const { setQuery,total,cart,categoryList } = useContext(ProductContext)
    
    return (
        <div className="searchbar">

            <label htmlFor="text">Search For Product: </label>
            <input type="text" id='text' onChange={(e) => setQuery(prev=>({...prev,search:e.target.value}))} />

            <label htmlFor="price">Sort By:</label>
            <select name="price" id="price" onChange={(e) => setQuery(prev => ({ ...prev, sortField: e.target.value }))}>
                <option value="">Default</option>
                <option value="price">price</option>
                <option value="rating">rating</option>
            </select>

            <label htmlFor="order">Sort Order:</label>
            <select name="order" id="order" onChange={(e) => setQuery(prev => ({ ...prev, sortOrder: e.target.value }))}>
                <option value="">Default</option>
                <option value="asc">ascending</option>
                <option value="desc">descending</option>
            </select>
            <label htmlFor="category">Sort By Category:</label>
            <select name="category" id="category" onChange={(e) => setQuery(prev => ({ ...prev, category: e.target.value }))}>
                <option value="">default</option>
                {
                    categoryList.map(x=>(
                        <option value={x}>{x}</option>
                    ))
                }
            </select>

            <h5>Total Items: {total}</h5>
            {cart.length!==0 && <h5>Cart Items:{cart.length}</h5>}
        </div>
    )
}

export default Navbar
