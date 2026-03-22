import { Flex } from "antd";
import { MenuOutlined } from "@ant-design/icons";

const HeaderMenuBar = ({ collapsed, setCollapsed }) => {
  return (
    <Flex justify="space-between" align="center" gap={10}>
      <MenuOutlined
        className="head-action-icon"
        onClick={() => setCollapsed(!collapsed)}
      />
      <h3 className="header-title">CONCEPS</h3>
    </Flex>
  );
};

export default HeaderMenuBar;
