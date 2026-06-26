import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../Components/ProductCard";
function ProductsPage(){
const [products,setProducts]=useState([]);

const baseApiUrl="http://127.0.0.1:8000/api/products";

useEffect(()=>{
axios.get(baseApiUrl).then(response=>{
    console.log(response.data)
    setProducts(response.data.data)
})
.catch(error=>{console.error(error.message)})
},[])
console.log(products)
    return <div>
       <div className="d-flex flex-wrap gap-3 justify-content-center">
        {products.map((product,i)=> <ProductCard key={i} product={product}/>)}
    </div>
    </div>
}export default ProductsPage;