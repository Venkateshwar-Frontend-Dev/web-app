import { FilterOutlined } from "@ant-design/icons";
import { Button } from "antd";

const CardHeader = ({ title, desc, btnText, filterBtn }) => {
  return (
    <div className="card-header">
      <div className="text">
        <h6>{title}</h6>
        <p>{desc}</p>
      </div>
      {filterBtn ? (
        <Button type="primary" icon={<FilterOutlined />}>
          {btnText}
        </Button>
      ) : (
        <div className="btn">
          <Button>{btnText}</Button>
        </div>
      )}
    </div>
  );
};

export default CardHeader;
