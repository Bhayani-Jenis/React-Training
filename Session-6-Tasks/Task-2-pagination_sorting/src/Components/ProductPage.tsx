import { useEffect, useState } from "react";

type product={
    id:number,
    title:string,
}
type ApiResponce={
products:product[]
}

const ProductPage = () => {
    const limit=10;
    const [data,setData]=useState<product[]>([])
    const [page,setPage]=useState(1)
    const [order,setOrder]=useState("")
    const [total,setTotal]=useState(0)


    let baseUrl=`https://dummyjson.com/products?limit=${limit}&skip=${(page-1)*limit}`
     if(order){
            baseUrl+=`&sortBy=price&order=${order}`
        }

    useEffect(()=>{
       
        fetch(baseUrl)
        .then(res=>res.json())
        .then((data:ApiResponce & {total:number})=>{setData(data.products);setTotal(data.total)})
        .catch(console.log)
    },[page,order])


  return (
    <div>
        <label htmlFor="sortby">Sort By Price</label>
        <select name="sortby" id="sortby" onChange={e=>setOrder(e.target.value)}>
            <option value="">Default</option>
            <option value="asc">low to high</option>
            <option value="desc">high to low</option>
        </select>

      {
        data.map(x=>(
            <p key={x.id}>{x.id}{x.title}</p>
        ))
      }
      <button disabled={page==1} onClick={()=>setPage(page-1)}>previous</button>
      <button disabled={page==Math.ceil(total/limit)} onClick={()=>setPage(page+1)}>next</button>
      <p>page {page} of {Math.ceil(total/limit)}</p>
    </div>
  )
}

export default ProductPage
