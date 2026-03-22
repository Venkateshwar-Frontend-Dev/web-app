import { RightOutlined } from "@ant-design/icons";

const Bredcrumbs = () => {
  return (
    <div className="bred-crumbs">
      <div className="bred-crum-link ">Bredcrum 1</div>
      <div className="bred-crum-link">
        <RightOutlined />
      </div>
      <div className="bred-crum-link active">Bredcrum 2</div>
    </div>
  );
};

export default Bredcrumbs;
