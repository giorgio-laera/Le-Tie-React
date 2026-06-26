
import { useState, useEffect } from "react";

import axios from "axios";
function CategoryData (){
   const [categories,setCategories]=useState([]);

const baseApiUrl="http://127.0.0.1:8000/api/categories";

useEffect(()=>{
axios.get(baseApiUrl).then(response=>{
    console.log(response.data)
    setCategories(response.data.data)
})
.catch(error=>{console.error(error.message)})
},[])
return {categories}
}export default CategoryData