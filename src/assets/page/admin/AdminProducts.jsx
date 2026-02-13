import { useState, useEffect, useRef } from "react";
import { Modal } from "bootstrap";
import { useDispatch, useSelector } from "react-redux";

// 元件
import ProductList from "../../components/ProductList";
import ProductInformation from "../../components/ProductInformation";
import UpdateModal from "../../components/UpdateModal";
import DeleteModal from "../../components/DeleteModal";
import Pagination from "../../components/Pagination";

// Redux
import {
  getProductsAsync,
  updateProductAsync,
  deleteProductAsync,
} from "../../../slices/productSlice";
import { pushToast } from "../../../slices/messageSlice";

// Modal 預設值
const defaultModalState = {
  imageUrl: "",
  title: "",
  category: "",
  unit: "",
  rate: "",
  origin_price: "",
  price: "",
  description: "",
  content: "",
  is_enabled: 0,
  imagesUrl: [""],
};

const AdminProducts = () => {
  const dispatch = useDispatch();

  // 1. 從 Redux 取得資料
  const { products, pagination } = useSelector((state) => state.products);
  // 本地狀態
  const [initialProduct, setInitialProduct] = useState({});
  const [tempProduct, setTempProduct] = useState(defaultModalState);
  const [isNew, setIsNew] = useState(false);

  // Modal Refs
  const productModalRef = useRef(null);
  const deleteModalRef = useRef(null);

  // 初始載入
  useEffect(() => {
    getProducts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 封裝取得產品的函式
  const getProducts = async (page = 1) => {
    await dispatch(getProductsAsync({ page, type: "admin" }));
  };

  // 開啟新增/編輯 Modal
  const openProductModal = (type, product) => {
    if (type === "create") {
      setTempProduct(defaultModalState);
      setIsNew(true);
    } else {
      setTempProduct(product);
      setIsNew(false);
    }
    const modal = new Modal(productModalRef.current, { backdrop: "static" });
    modal.show();
  };

  // 關閉新增/編輯 Modal
  const closeProductModal = () => {
    const modal = Modal.getInstance(productModalRef.current);
    modal.hide();
  };

  // 開啟刪除 Modal
  const openDeleteModal = (product) => {
    setTempProduct(product);
    const modal = new Modal(deleteModalRef.current, { backdrop: "static" });
    modal.show();
  };

  // 關閉刪除 Modal
  const closeDeleteModal = () => {
    const modal = Modal.getInstance(deleteModalRef.current);
    modal.hide();
  };

  // 處理新增/編輯提交
  const handleUpdateProduct = async () => {
    try {
      const data = {
        ...tempProduct,
        origin_price: Number(tempProduct.origin_price),
        price: Number(tempProduct.price),
        is_enabled: tempProduct.is_enabled ? 1 : 0,
        rate: tempProduct.rate || 0,
        imagesUrl: (tempProduct.imagesUrl || []).filter((url) => url !== ""),
      };
      const resultMsg = await dispatch(
        updateProductAsync({ data, isNew }),
      ).unwrap();

      dispatch(
        pushToast({ title: "系統通知", body: resultMsg, type: "success" }),
      );
      closeProductModal();
      getProducts(pagination.current_page);
    } catch (error) {
      dispatch(pushToast({ title: "更新失敗", body: error, type: "danger" }));
    }
  };

  // 處理刪除提交
  const handleDeleteProduct = async () => {
    try {
      const resultMsg = await dispatch(
        deleteProductAsync(tempProduct.id),
      ).unwrap();

      dispatch(
        pushToast({ title: "系統通知", body: resultMsg, type: "success" }),
      );
      closeDeleteModal();
      getProducts(pagination.current_page);
    } catch (error) {
      dispatch(pushToast({ title: "刪除失敗", body: error, type: "danger" }));
    }
  };

  // 處理切換啟用狀態 (Switch Toggle)
  const handleToggleStatus = async (product) => {
    try {
      const updatedData = {
        ...product,
        is_enabled: product.is_enabled ? 0 : 1,
      };
      await dispatch(
        updateProductAsync({ data: updatedData, isNew: false }),
      ).unwrap();

      dispatch(
        pushToast({ title: "系統通知", body: "狀態更新成功", type: "success" }),
      );
      getProducts(pagination.current_page);
    } catch (error) {
      dispatch(pushToast({ title: "更新失敗", body: error, type: "danger" }));
    }
  };

  return (
    <>
      <div className="container mt-5">
        <div className="row mb-5 border-dark border-4"></div>
        <div className="row mt-2">
          <div className="col-md-8">
            <ProductList
              products={products}
              openModalInstance={openProductModal}
              openDeleteModalInstance={openDeleteModal}
              setInitialProduct={setInitialProduct}
              handleToggleStatus={handleToggleStatus}
            />
          </div>
          <div className="col-md-4 gx-5">
            <ProductInformation initialProduct={initialProduct} />
          </div>
        </div>

        <div className="row">
          <Pagination pageInfo={pagination} handlePageChange={getProducts} />
        </div>
      </div>

      <UpdateModal
        modalRef={productModalRef}
        defaultProduct={tempProduct}
        setDefaultProduct={setTempProduct}
        modalName={isNew ? "create" : "edit"}
        closeModalInstance={closeProductModal}
        updateProduct={handleUpdateProduct}
      />

      <DeleteModal
        deleteModalRef={deleteModalRef}
        defaultProduct={tempProduct}
        closeDeleteModalInstance={closeDeleteModal}
        deleteProductBtn={handleDeleteProduct}
      />
    </>
  );
};

export default AdminProducts;
