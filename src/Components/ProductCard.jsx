
function ProductCard({product}){
    console.log(product)
    const{id, name, description, type,image,categories }=product;
    const baseImgUrl= 'http://127.0.0.1:8000/storage/'
    console.log(image.path)
  return  <div className="card col-6  h-25" >
  <img className="card-img-top w-100 h-100" src={baseImgUrl + image.path} alt={image.alt_text}/>
  <div className="card-body">
    <h5 className="card-title">{name}</h5>
    <span className=" badge" style={{backgroundColor: type.color}}>{type.name}</span> 
    <p className="card-text">{description}</p>
    {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
  </div>
</div>
} export default ProductCard;