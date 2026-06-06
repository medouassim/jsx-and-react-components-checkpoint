import product from "../product";
function Image () {
    return <img className="w-full" src={product.image} alt={product.name}/>
}
export default Image