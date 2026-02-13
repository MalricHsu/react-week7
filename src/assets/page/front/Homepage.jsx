import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const baseUrl = import.meta.env.VITE_BASE_URL;
  const apiPath = import.meta.env.VITE_API_PATH;

  useEffect(() => {
    const getProducts = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get(
          `${baseUrl}/v2/api/${apiPath}/products/all`,
        );
        // 只取前 4 筆當作熱門商品顯示
        setProducts(res.data.products.slice(0, 4));
      } catch (error) {
        console.error("取得產品失敗:", error);
      } finally {
        setIsLoading(false);
      }
    };
    getProducts();
  }, [apiPath, baseUrl]);

  return (
    <div className="home-container">
      <header className="position-relative w-100 vh-100 d-flex align-items-center justify-content-center overflow-hidden">
        <div
          className="position-absolute top-0 start-0 w-100 h-100 hero-bg"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=2600&auto=format&fit=crop')",
          }}
        ></div>

        <div className="container position-relative text-center text-white z-2">
          <h2 className="display-6 fw-light mb-2 opacity-75 animate-up">
            Welcome to
          </h2>
          <h1
            className="display-1 fw-bold mb-4 animate-up delay-1"
            style={{ letterSpacing: "8px" }}
          >
            OFF MODE
          </h1>
          <p className="fs-4 fw-light mb-5 opacity-75 animate-up delay-2">
            為你的繁忙日常，按下暫停鍵。
          </p>
          <Link
            to="/product"
            className="btn btn-light rounded-0 px-5 py-3 fw-bold tracking-wider animate-up delay-3"
          >
            立即選購
          </Link>
        </div>
      </header>

      <section id="hot-sales" className="py-5 bg-white">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">Selected Items</h2>
            <p className="text-muted">本週熱門舒壓選物</p>
            <div
              className="mx-auto"
              style={{ width: "50px", height: "2px", background: "#333" }}
            ></div>
          </div>

          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-secondary"></div>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
              {products.map((product) => (
                <div className="col" key={product.id}>
                  <div className="card h-100 border-0 product-card cursor-pointer">
                    <div className="position-relative overflow-hidden bg-light">
                      <Link to={`/product/${product.id}`}>
                        <img
                          src={product.imageUrl}
                          className="card-img-top rounded-0 object-fit-cover product-img"
                          alt={product.title}
                          style={{ height: "300px", width: "100%" }}
                        />
                      </Link>

                      {product.price < product.origin_price && (
                        <span className="position-absolute top-0 start-0 bg-dark text-white px-3 py-1 m-3 small">
                          SALE
                        </span>
                      )}
                    </div>
                    <div className="card-body text-center pt-3 px-0">
                      <h5 className="card-title fs-6 text-truncate mb-2">
                        <Link
                          to={`/product/${product.id}`}
                          className="text-decoration-none text-dark hover-underline"
                        >
                          {product.title}
                        </Link>
                      </h5>
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        {product.origin_price > product.price && (
                          <small className="text-muted text-decoration-line-through">
                            NT${product.origin_price}
                          </small>
                        )}
                        <span className="card-text fw-bold text-dark">
                          NT$ {product.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="row g-4 text-center">
            {/* 1. WEAR */}
            <div className="col-6 col-md-3">
              <Link
                to="/product"
                className="text-decoration-none text-dark group-hover"
              >
                <div className="category-card p-4 h-100 bg-white shadow-sm border-0 d-flex flex-column align-items-center justify-content-center">
                  <div
                    className="icon-circle mb-3 bg-light rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-person-hearts fs-2 text-secondary"></i>
                  </div>
                  <h4 className="fw-bold mb-1 letter-spacing-1">WEAR</h4>
                  <p className="text-muted small mb-0">親膚居家服飾</p>
                  <span className="btn-link mt-3 text-secondary opacity-0 transition-opacity arrow-btn">
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </div>
              </Link>
            </div>

            {/* 2. BREATHE */}
            <div className="col-6 col-md-3">
              <Link
                to="/product"
                className="text-decoration-none text-dark group-hover"
              >
                <div className="category-card p-4 h-100 bg-white shadow-sm border-0 d-flex flex-column align-items-center justify-content-center">
                  <div
                    className="icon-circle mb-3 bg-light rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-wind fs-2 text-secondary"></i>
                  </div>
                  <h4 className="fw-bold mb-1 letter-spacing-1">BREATHE</h4>
                  <p className="text-muted small mb-0">療癒擴香與精油</p>
                  <span className="btn-link mt-3 text-secondary opacity-0 transition-opacity arrow-btn">
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </div>
              </Link>
            </div>

            {/* 3. SLEEP */}
            <div className="col-6 col-md-3">
              <Link
                to="/product"
                className="text-decoration-none text-dark group-hover"
              >
                <div className="category-card p-4 h-100 bg-white shadow-sm border-0 d-flex flex-column align-items-center justify-content-center">
                  <div
                    className="icon-circle mb-3 bg-light rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-moon-stars fs-2 text-secondary"></i>
                  </div>
                  <h4 className="fw-bold mb-1 letter-spacing-1">SLEEP</h4>
                  <p className="text-muted small mb-0">深層睡眠寢具</p>
                  <span className="btn-link mt-3 text-secondary opacity-0 transition-opacity arrow-btn">
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </div>
              </Link>
            </div>

            {/* 4. RELAX */}
            <div className="col-6 col-md-3">
              <Link
                to="/product"
                className="text-decoration-none text-dark group-hover"
              >
                <div className="category-card p-4 h-100 bg-white shadow-sm border-0 d-flex flex-column align-items-center justify-content-center">
                  <div
                    className="icon-circle mb-3 bg-light rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-cup-hot fs-2 text-secondary"></i>
                  </div>
                  <h4 className="fw-bold mb-1 letter-spacing-1">RELAX</h4>
                  <p className="text-muted small mb-0">放鬆小物與配件</p>
                  <span className="btn-link mt-3 text-secondary opacity-0 transition-opacity arrow-btn">
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-dark py-5">
        <div className="container py-5 text-center">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="mb-4 text-secondary">
                <i className="bi bi-moon-fill fs-1"></i>
              </div>
              <h2 className="mb-4 fw-bold" style={{ letterSpacing: "2px" }}>
                ABOUT OFF MODE
              </h2>
              <p
                className="lead text-muted lh-lg mb-0"
                style={{ fontSize: "1.1rem" }}
              >
                在這個資訊過載的時代，
                <br />
                我們相信「休息」不是偷懶，而是為了走更長遠的路。
                <br />
                Off Mode 致力於提供最高品質的睡眠與舒壓體驗，
                <br />
                從觸覺、嗅覺到視覺，全方位打造你的私人避風港。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
