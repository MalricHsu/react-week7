const Pagination = ({ pageInfo, handlePageChange }) => {
  return (
    <>
      <div className="d-flex justify-content-center">
        <nav>
          <ul className="pagination">
            {/* 上一頁 */}
            <li className={`page-item ${!pageInfo.has_pre && "disabled"}`}>
              <a
                className="page-link"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (pageInfo.has_pre) {
                    handlePageChange(pageInfo.current_page - 1);
                  }
                }}
              >
                上一頁
              </a>
            </li>

            {/* 頁碼迴圈 */}
            {Array.from({ length: pageInfo.total_pages }).map((_, index) => {
              const page = index + 1;
              return (
                <li
                  className={`page-item ${
                    pageInfo.current_page === page && "active"
                  } `}
                  key={page}
                >
                  <a
                    className="page-link"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageChange(page);
                    }}
                  >
                    {page}
                  </a>
                </li>
              );
            })}

            {/* 下一頁 */}
            <li className={`page-item ${!pageInfo.has_next && "disabled"}`}>
              <a
                className="page-link"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (pageInfo.has_next) {
                    handlePageChange(pageInfo.current_page + 1);
                  }
                }}
              >
                下一頁
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Pagination;
