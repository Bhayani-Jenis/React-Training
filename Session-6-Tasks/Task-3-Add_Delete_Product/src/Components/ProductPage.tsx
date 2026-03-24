import { useEffect, useState } from "react"
type product = {
    id: number,
    title: string
}
const ProductPage = () => {
    // const [data, setData] = useState<product[]>([])
    const [copydata, setCopyData] = useState<product[]>([])
    const [input,setInput]=useState("")
    useEffect(() => {

        fetch("https://dummyjson.com/products")
            .then(res => res.json())
            .then(data => setCopyData(data.products))
            .catch(console.log)

    }, [])


    function handledelete(id:number){
        setCopyData(copydata.filter(x=>x.id!==id))
    }
    function handleadd(product:product){
        setCopyData([product,...copydata])
    }

    return (
        <div>
            <label htmlFor="title">Title</label>
            <input type="text" id="title" onChange={(e)=>setInput(e.target.value)} />
            <button onClick={()=>handleadd({id:Number(Date.now()),title:input})}>Add Task</button>

            {
                copydata.map((x) => (
                    <div key={x.id}>
                        <p>{x.id}</p>
                        <p>{x.title}</p>
                        <button onClick={()=>handledelete(x.id)}>Delete</button>
                    </div>
                ))
            }
        </div>
    )
}

export default ProductPage
