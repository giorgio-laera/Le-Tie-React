import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../Components/ProductCard";
function ProductFilteredPage(){
const [productsFiltered,setProductsFiltered]=useState([]);

const baseApiUrl="http://127.0.0.1:8000/api/products";

const { category } = useParams();

useEffect(()=>{
axios.get(baseApiUrl).then(response=>{
    console.log(response.data.data)

    // const productFilter=response.data.data;

    const datiFiltrati=response.data.data.filter(product =>{
     return product.categories.some(categoryFilter=> categoryFilter.name.includes(category)
    )})
    setProductsFiltered(datiFiltrati)
    })
.catch(error=>{console.error(error.message)})
},[category])
console.log(productsFiltered)
if (productsFiltered?.length >0) {
    return <div className="d-flex flex-wrap gap-3 justify-content-center">
        
        {productsFiltered.map((product,i)=> <ProductCard key={i} product={product}/>)}
    </div>
}else{
    return <div className="d-flex flex-wrap gap-3 justify-content-center">
         <h1>Non ci sono prodotti disponibili per {category}</h1>
        </div>
}
 
}export default ProductFilteredPage;