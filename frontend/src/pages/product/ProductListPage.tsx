import { useEffect, useState } from "react";
import CommonSearch from "../../components/common/CommonSearch";
import { fetchProducts } from "./services/productService";
import type { Product } from "./types";
import ProductCard from "../../components/product/ProductCard";

const ProductListPage = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setAllProducts(data);
      } catch {
        setError("Unable to load products right now.");
      } finally {
        setLoading(false);
      }
    };

    void loadProducts();
  }, []);

  return (
    <div className="container py-4">
      {/* Header Panel */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="mb-1 text-dark-blue fw-semibold">Products</h2>
          <p className="text-muted mb-0 small">
            Browse available products from the fake API.
          </p>
        </div>
        <div className="d-flex gap-2 flex-wrap align-items-center">
          <CommonSearch
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search products"
          />
        </div>
      </div>

      {/* Main Status & Rendering Switch Boards */}
      {loading ? (
        <div className="d-flex align-items-center justify-content-center p-5">
          <div className="text-muted">Loading products...</div>
        </div>
      ) : error ? (
        <div className="alert alert-danger rounded-3">{error}</div>
      ) : allProducts.length === 0 ? (
        <div className="text-center text-muted p-5 border rounded-3 bg-white">
          No products available to view.
        </div>
      ) : (
        <div className="row g-4">
          {allProducts
            .filter((product) =>
              [product.title, product.description, product.category]
                .join(" ")
                .toLowerCase()
                .includes(searchTerm.trim().toLowerCase()),
            )
            .map((product) => (
              <div key={product.id} className="col-md-6 col-lg-4">
                <ProductCard product={product} />
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
