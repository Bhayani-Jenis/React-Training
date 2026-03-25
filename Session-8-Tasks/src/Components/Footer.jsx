import React, { useContext } from 'react'
import { ProductContext } from '../Context/ProductProvider'

const Footer = () => {
    const {query,setQuery,total,limit}=useContext(ProductContext)
  return (
      <span>
                <button className='page-btn' onClick={() => setQuery(prev=>({...prev,page:prev.page-1}))} disabled={query.page === 1}>prev</button>
                <button className='page-btn' onClick={() => setQuery(prev=>({...prev,page:prev.page+1}))} disabled={query.page === Math.ceil(total / limit)}>next</button>
                <p>Page {query.page} of {Math.ceil(total / limit)}</p>
            </span>
  )
}

export default Footer
