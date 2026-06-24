import { Link } from "react-router-dom";

function MenuCard({category}){
const {id,name}=category;

    console.log(name)
   return <div className="card" key={id}>
  <div className="card-body">
    <h5 className="card-title">{name}</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    <Link to={`/products/${name}`} className="btn btn-outline-dark">Card link</Link>


  </div>
</div>
}export default MenuCard;