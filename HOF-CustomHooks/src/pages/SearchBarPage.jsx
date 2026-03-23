import useDebouncing from '../Components/useDebouncing'
import { useState } from 'react'
const SearchBarPage = () => {
    const [input, setInput] = useState("")
    const debouncedValue = useDebouncing(input, 500)

    return (
        <div>
            <label htmlFor="">SearchBar For Product : </label>
            <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder='Search For Any Product' />
            <div className='data-container'>
                {debouncedValue && debouncedValue.products.map(x => (
                    <div key={x.id} className='data-cad'>
                        <img src={x.thumbnail} alt="" />
                        <h3>{x.title}</h3>
                        <p>{x.price}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SearchBarPage
