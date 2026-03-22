import { Drawer, Button, Tag, Rate } from "antd";
import pImg from "../../assets/p1.png";

const ProductDrawer = ({ open, onClose, product }) => {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      size={"400px"}
      className="product-drawer"
      title="Product Details"
    >
      {product && (
        <div>
          <div className="drawer-img">
             {product.badge && <span className="badge">{product.badge}</span>}
            <img src={pImg} alt="" />
          </div>

          {/* Content */}
          <div className="drawer-content">
            <h3>{product.title}</h3>

            <p className="desc">
              Lightweight and stylish sneakers with all-day comfort.
            </p>

            <div className="info-row">
              <span>Availability</span>
              <Tag variant="solid" color="green">In Stock</Tag>
            </div>

            <div className="info-row">
              <span>SKU</span>
              <span>SH-001</span>
            </div>

            <div className="info-row">
              <span>Category</span>
              <span>Sneakers</span>
            </div>

            <div className="info-row">
              <span>Rating</span>
              <Rate disabled value={product.rating} />
            </div>

            <div className="price">
              {product.oldPrice && (
                <span className="old">${product.oldPrice}</span>
              )}
              <span className="new">${product.price}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="drawer-footer">
            <Button type="primary" block>
              Add to Cart
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default ProductDrawer;
