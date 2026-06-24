
function ProductCard({product}){
    console.log(product)
    const{id, name, description, type,image,categories }=product;
    console.log(image.path)
  return  <div className="card col-6" >
  <img className="card-img-top" src={image.path} alt={image.alt_text}/>
  <div className="card-body">
    <h5 className="card-title">{name}</h5>
    <span class=" badge" style={{backgroundColor: type.color}}>{type.name}</span> 
    <p className="card-text">{description}</p>
    {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
  </div>
</div>
} export default ProductCard;