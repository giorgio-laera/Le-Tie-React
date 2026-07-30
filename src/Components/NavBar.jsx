import style from "../Modules/NavBar.module.css"
import { NavLink, Link } from "react-router-dom";
import Dropdown from 'react-bootstrap/Dropdown';
import CategoryData from "../Data/CategoryData";
import { DropdownItem } from "react-bootstrap";

function NavBar() {
const {categories}= CategoryData();
console.log('categorie da file',categories)

return <div className=' container d-flex gap-2'>
    <nav className={`${style.NavBar}  navbar sticky-top navbar-light bg-light`}>
 <h2>Le Tie</h2>
 <div className="ms-3">
    <NavLink className="navbar-brand" to={`/`}>Home</NavLink>
    <NavLink className="navbar-brand" to={`/products`}>Products</NavLink>
   
 </div>

     <Dropdown className="navbar-brand ">
      <Dropdown.Toggle variant="success" id="dropdown-basic" className="navbar-brand bg-white border-0">
        Cerca tramite categoria
      </Dropdown.Toggle>

      <Dropdown.Menu>
         {categories.map((category, i)=> <Dropdown.Item as={NavLink} className="text-decoration-none text-black m-1" key={i} to={`/products/${category.name}`}>{category.name}</Dropdown.Item>)}

      </Dropdown.Menu>
    </Dropdown>
</nav></div>
}
 export default NavBar;