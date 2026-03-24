import { useState } from "react"
import useDebounce from "../Hooks/useDebounce"

type product={
    id:number,
    title:string
}   

const SearchBar = () => {
    const [query, setQuery] = useState("")
    const [ data, error ] = useDebounce<product>(query, 1000);
    console.log(data);
    
    return (
        <div>
            <label htmlFor="query">Search For Product</label>
            <input type="text" name="query" onChange={(e) => setQuery(e.target.value)} />
            {error && <p>Error occurs:{error}</p>}
            {
                data.map((x,i)=>(<p key={x.id}>{i}....{x.title}</p>))
            }
        </div>
    )
}

export default SearchBar
