import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductDetailCard from "../../components/product/ProductDetailCard";
import { fetchProductById } from "./services/productService";
import type { Product } from "./types";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id ?? "");
        setProduct(data);
      } catch {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  return (
    <div className="container py-4">
      <button
        type="button"
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate("/products")}
      >
        Back to Products
      </button>

      {loading ? (
        <div className="text-muted">Loading product details...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : product ? (
        <ProductDetailCard product={product} />
      ) : null}
    </div>
  );
};

export default ProductDetailPage;
