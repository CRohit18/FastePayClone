import { useNavigate } from "react-router-dom";
import type { Product } from "../../pages/product/types";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();

  return (
    <div className="card h-100 shadow-sm border-light">
      <img
        src={product.image}
        alt={product.title}
        className="card-img-top"
        style={{ height: "220px", objectFit: "contain", padding: "1rem" }}
      />
      <div className="card-body d-flex flex-column">
        <span className="badge bg-light text-dark align-self-start mb-2">
          {product.category}
        </span>
        <h6 className="card-title">{product.title}</h6>
        <p className="text-muted small mb-3 flex-grow-1">
          {product.description.slice(0, 100)}...
        </p>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <strong>${product.price.toFixed(2)}</strong>
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
