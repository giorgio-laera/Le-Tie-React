import { useState, useEffect } from "react";
import axios from "axios";
import MenuCard from "../Components/MenuCard";

function HomePage(){
    const [categories,setCategories]=useState([]);

const baseApiUrl="http://127.0.0.1:8000/api/categories";

useEffect(()=>{
axios.get(baseApiUrl).then(response=>{
    console.log(response.data)
    setCategories(response.data.data)
})
.catch(error=>{console.error(error.message)})
},[])
console.log('categoria',categories)
    return <div className="d-flex flex-column container gap-4">
       {categories.map((category, i)=>  <MenuCard key={i} category={category} />)}
        
    </div>
}export default HomePage;