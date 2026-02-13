import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "../../components/Pagination";
import { currency } from "../../utils/filter";
import { getProductsAsync } from "../../../slices/productSlice";
import { addToCartAsync } from "../../../slices/cartSlice";

const ProductPage = () => {
  const dispatch = useDispatch();

  const { products, pagination } = useSelector((state) => state.products);

  const { loadingItem } = useSelector((state) => state.cart);

  // 3. 取得產品列表
  const getProducts = (page = 1) => {
    dispatch(getProductsAsync({ page, type: "client" }));
  };

  useEffect(() => {
    getProducts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 4. 加入購物車處理函式
  const handleAddToCart = (product_title, product_id) => {
    dispatch(addToCartAsync({ product_title, product_id, qty: 1 }));
  };

  return (
    <>
      {" "}
      <div className="container mt-4">
        <h2 className="mb-4 text-center">熱門商品</h2>
        <div className="row">
          {products.map((product) => {
            return (
              <div className="col-md-4 col-12 mb-4" key={product.id}>
                <div className="card h-100 shadow-sm border-0">
                  <div className="overflow-hidden" style={{ height: "300px" }}>
                    <img
                      src={product.imageUrl}
                      className="card-img-top object-fit-cover w-100 h-100"
                      alt={product.title}
                      style={{ transition: "transform 0.3s" }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.transform = "scale(1.1)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    />
                  </div>

                  <div className="card-body d-flex flex-column">
                    <div className="mb-2">
                      <span className="badge bg-primary">
                        {product.category}
                      </span>
                    </div>

                    <h5 className="card-title text-truncate">
                      {product.title}
                    </h5>

                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <div>
                        {product.origin_price > product.price && (
                          <small className="text-muted text-decoration-line-through me-2">
                            NT$ {currency(product.origin_price)}
                          </small>
                        )}
                        <span className="h5 text-danger fw-bold">
                          NT$ {currency(product.price)}
                        </span>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <Link
                        to={`/product/${product.id}`}
                        className="btn btn-outline-dark w-50 mt-3 me-2"
                      >
                        查看更多
                      </Link>

                      {/* 5. 加入購物車按鈕 */}
                      <button
                        className="btn btn-outline-success w-50 mt-3"
                        onClick={() =>
                          handleAddToCart(product.title, product.id)
                        }
                        disabled={loadingItem === product.id}
                      >
                        加入購物車
                        {/* 顯示對應按鈕的轉圈圈 */}
                        {loadingItem === product.id && (
                          <span
                            className="spinner-border spinner-border-sm ms-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="row">
          <Pagination pageInfo={pagination} handlePageChange={getProducts} />
        </div>
      </div>
    </>
  );
};

export default ProductPage;
