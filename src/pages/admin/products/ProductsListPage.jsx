import { Col, Row, Pagination } from "antd";
import { useState } from "react";
import CardHeader from "../../../components/card/CardHeader";
import ProductCard from "../../../components/product/ProductCard";
import ProductDrawer from "../../../components/product/ProductDrawer";
import { PRODUCTS } from "../../../static/productList";
import "../../../css/product.css";

const ProductsListPage = () => {
  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // drawer state
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleOpen = (item) => {
    setSelectedProduct(item);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  // data slice
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = PRODUCTS.slice(startIndex, startIndex + pageSize);

  return (
    <>
      <CardHeader
        title="Products"
        desc="Central Hub for Personal Customization"
        btnText="filter"
        filterBtn={true}
      />

      {/* Grid */}
      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        {paginatedData.map((item) => (
          <Col key={item.id} xs={24} sm={12} md={8} lg={6}>
            <ProductCard item={item} onClick={() => handleOpen(item)} />
          </Col>
        ))}
      </Row>

      {/* Pagination */}
      <div style={{ marginTop: 20, textAlign: "right" }}>
        <Pagination
          align="end"
          current={currentPage}
          pageSize={pageSize}
          total={PRODUCTS.length}
          showSizeChanger
          pageSizeOptions={["8", "12", "16"]}
          onChange={(page, size) => {
            setCurrentPage(page);
            setPageSize(size);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>

      {/* Drawer */}
      <ProductDrawer
        open={open}
        onClose={handleClose}
        product={selectedProduct}
      />
    </>
  );
};

export default ProductsListPage;
