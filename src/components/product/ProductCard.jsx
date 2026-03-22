import { Button } from "antd";
import { ShoppingCartOutlined, StarFilled } from "@ant-design/icons";
import pImg from "../../assets/p1.png";

const ProductCard = ({ item, onClick }) => {
  return (
    <div className="product-card" onClick={onClick}>
      {/* Image */}
      <div className="product-img">
        {item.badge && <span className="badge">{item.badge}</span>}
        <img src={pImg} alt={item.title} />
      </div>

      {/* Title */}
      <h4 className="product-title">{item.title}</h4>

      {/* Bottom */}
      <div className="product-footer">
        <div className="left">
          <span className="rating">
            <StarFilled /> {item.rating}
          </span>
        </div>
        <div className="right">
          <div className="price">
            {item.oldPrice && <span className="old">${item.oldPrice}</span>}
            <span className="new">${item.price}</span>
          </div>
          <Button icon={<ShoppingCartOutlined />} size="small">
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
