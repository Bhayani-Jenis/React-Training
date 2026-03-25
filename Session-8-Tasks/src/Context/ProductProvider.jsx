import React, { createContext, useEffect, useMemo, useState } from 'react'
import useDebounce from '../Hooks/useDebounce'

export const ProductContext = createContext()

export const ProductProvider = ({ children }) => {

  const [query, setQuery] = useState({
    page: 1,
    search: "",
    sortField: "",
    sortOrder: "",
    category: "",
  })

  const [data, setData] = useState([])
  const [cart, setCart] = useState([])
  const [categoryList, setCategoryList] = useState([])
  let [total, setTotal] = useState(0);

  let search = useDebounce(query.search)
  const limit = 10;

  useEffect(() => {
    async function fetchData() {
      try {
        let url = `https://dummyjson.com/products?limit=${limit}&skip=${(query.page - 1) * limit}`
        if (query.category) {
          url = `https://dummyjson.com/products/category/${query.category}`
        }
        if (search) {
          url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${(query.page - 1) * limit}`
        }
        if (query.sortField) {
          url += `&sortBy=${query.sortField}&order=${query.sortOrder}`
        }

        const res = await fetch(url)
        const resdata = await res.json()
        setTotal(resdata.total)
        setData(resdata.products)
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, [query.page, search, query.sortField, query.sortOrder, query.category])

  useEffect(() => {
    async function fetchCategory() {
      fetch("https://dummyjson.com/products/category-list")
        .then(res => res.json())
        .then(setCategoryList)
        .catch(console.log)
    }
    fetchCategory()
  }, [])

  const value = useMemo(()=>({
    data, query, setQuery, total, limit, cart, setCart, categoryList
  }),[cart,data,categoryList,query,total])

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}

