import { Link } from "react-router-dom";
import Rating from "../../components/rating/Rating";


const ProductList = ({products}) => {
  return (
    <div className="product-list">
     {products.map((product) => (
        <Link key={product.id}  to={`/products/${product.id}`} className="product-item">
            <img src={product.image} alt={product.title} className="product-item-image" />
            <h3 className="product-item-title">{product.title}</h3>
            <Rating rating={product.rating} reviews={product.reviews} />
            <div className="product-item-price">${product.price}</div>
        </Link>
      ))}
    </div>
  );
};

export default ProductList;