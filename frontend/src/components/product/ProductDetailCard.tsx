import type { Product } from "../../pages/product/types";

type ProductDetailCardProps = {
  product: Product;
};

const ProductDetailCard = ({ product }: ProductDetailCardProps) => {
  return (
    <div className="card shadow-sm border-light">
      <div className="row g-0">
        <div className="col-md-4 p-4 d-flex align-items-center justify-content-center">
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: "260px", objectFit: "contain", width: "100%" }}
          />
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <span className="badge bg-light text-dark mb-3">{product.category}</span>
            <h3 className="card-title mb-3">{product.title}</h3>
            <p className="text-muted">{product.description}</p>
            <div className="d-flex flex-wrap gap-3 mb-3">
              <span className="fw-semibold">Price: ${product.price.toFixed(2)}</span>
              <span className="fw-semibold">Rating: {product.rating.rate}/5</span>
              <span className="fw-semibold">Reviews: {product.rating.count}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailCard;
