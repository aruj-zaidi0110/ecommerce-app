import { Link } from "react-router-dom";
import type { Product } from "../types/product";
import RequireRole from "./RequireRole";

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
  onAddToCart: (product: Product) => void;
}

function ProductCard({
  product,
  onDelete,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div>
      <h3>{product.name}</h3>
      <p>Price: ₹ {product.price}</p>
      <p>{product.description}</p>

      <Link to={`/products/${product.id}`}>View Details</Link>

      <RequireRole roles={["Admin"]}>
        <>
          {" | "}
          <Link to={`/products/edit/${product.id}`}>Edit</Link>
          {" | "}
          <button onClick={() => onDelete(product.id)}>Delete</button>
        </>
      </RequireRole>

      {" | "}
      <button onClick={() => onAddToCart(product)}>Add To Cart</button>

      <hr />
    </div>
  );
}
export default ProductCard;
