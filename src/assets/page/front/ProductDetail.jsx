import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// Actions & Utils
import { getSingleProductAsync } from "../../../slices/productSlice";
import { addToCartAsync } from "../../../slices/cartSlice";
import { currency } from "../../utils/filter";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  // 1. 本地 UI 狀態
  const [product, setProduct] = useState({});
  const [mainImage, setMainImage] = useState("");
  const [qty, setQty] = useState(1);

  // 2. 從 Redux 取得 Loading 狀態
  const { isLoading: isProductLoading } = useSelector(
    (state) => state.products,
  );
  const { loadingItem } = useSelector((state) => state.cart);

  // 3. 取得產品資料
  useEffect(() => {
    const getProduct = async () => {
      try {
        // 這裡使用 unwrap 讓異步結果直接回傳到元件處理
        const result = await dispatch(getSingleProductAsync(id)).unwrap();
        setProduct(result);
        setMainImage(result.imageUrl);
      } catch (error) {
        console.error(error);
      }
    };
    getProduct();
  }, [dispatch, id]);

  // 4. 加入購物車處理
  const handleAddToCart = (product_title) => {
    dispatch(
      addToCartAsync({
        product_title,
        product_id: product.id,
        qty: Number(qty), // 確保傳入的是數字
      }),
    );
  };

  return (
    <div className="container mt-5">
      {/* 麵包屑導覽 */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/" className="text-decoration-none text-muted">
              首頁
            </Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/product" className="text-decoration-none text-muted">
              {product.category}
            </Link>
          </li>
          <li className="breadcrumb-item active">{product.title}</li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-7">
          {/* 主圖顯示 */}
          <div
            style={{
              height: "400px",
              backgroundImage: `url(${mainImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="rounded mb-3 border shadow-sm"
          ></div>

          {/* 縮圖列表 */}
          <div className="d-flex gap-2 overflow-auto pb-2">
            <img
              src={product.imageUrl}
              alt="main"
              className={`img-thumbnail object-fit-cover ${mainImage === product.imageUrl ? "border-primary border-2" : ""}`}
              style={{ width: "100px", height: "100px", cursor: "pointer" }}
              onClick={() => setMainImage(product.imageUrl)}
            />
            {product.imagesUrl?.map(
              (img, index) =>
                img && (
                  <img
                    key={index}
                    src={img}
                    alt={`thumb-${index}`}
                    className={`img-thumbnail object-fit-cover ${mainImage === img ? "border-primary border-2" : ""}`}
                    style={{
                      width: "100px",
                      height: "100px",
                      cursor: "pointer",
                    }}
                    onClick={() => setMainImage(img)}
                  />
                ),
            )}
          </div>
        </div>

        <div className="col-md-5">
          <span className="badge bg-primary mb-2">{product.category}</span>
          <h1 className="h2 fw-bold mb-3">{product.title}</h1>
          <p className="text-muted mb-4">{product.description}</p>

          <div className="d-flex align-items-end mb-4">
            <h4 className="fw-bold text-danger mb-0 me-2">
              NT$ {currency(product.price)}
            </h4>
            <span className="text-decoration-line-through text-muted small">
              NT$ {currency(product.origin_price)}
            </span>
          </div>

          <div className="mb-4">
            <h5 className="fw-bold fs-6 border-start border-4 border-primary ps-2">
              商品內容：
            </h5>
            <p className="ms-3">{product.content}</p>
          </div>

          <hr />

          <div className="row align-items-center mb-4">
            <div className="col-6">
              <div className="d-flex align-items-center">
                <label htmlFor="qtySelect" className="text-nowrap me-2">
                  數量：
                </label>
                <select
                  className="form-select"
                  id="qtySelect"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                >
                  {[...Array(15)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="col-6 text-end">
              <span className="text-muted">單位：{product.unit}</span>
            </div>
          </div>

          <button
            className="btn btn-primary w-100 py-2 rounded-pill shadow-sm"
            onClick={() => handleAddToCart(product.title)}
            disabled={loadingItem === product.id}
          >
            {loadingItem === product.id ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                ></span>
                處理中...
              </>
            ) : (
              <>
                <i className="bi bi-cart-plus me-2"></i>
                加入購物車
              </>
            )}
          </button>
        </div>
      </div>

      {/* 產品讀取遮罩 */}
      {isProductLoading && (
        <div
          className="position-fixed inset-0 d-flex justify-content-center align-items-center bg-white bg-opacity-75"
          style={{ zIndex: 1050 }}
        >
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
