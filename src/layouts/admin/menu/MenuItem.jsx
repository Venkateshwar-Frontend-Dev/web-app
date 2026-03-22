import { Menu } from "antd";
import {
  DashboardOutlined,
  FormOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const MenuItem = ({ isMobile, setCollapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const getSelectedKey = () => {
    if (location.pathname === "/dashboard") return "1";
    if (location.pathname === "/users") return "2";
    if (location.pathname === "/user/add") return "3";
    if (location.pathname === "/products") return "4";
    return "1";
  };

  useEffect(() => {
    getSelectedKey();
  }, [location]);

  return (
    <Menu
      selectedKeys={[getSelectedKey()]}
      onClick={({ key }) => {
        if (key === "1") navigate("/dashboard");
        if (key === "2") navigate("/users");
        if (key === "3") navigate("/user/add");
        if (key === "4") navigate("/products");
        if (isMobile) setCollapsed(true);
      }}
      items={[
        {
          key: "1",
          icon: <DashboardOutlined />,
          label: "Dashboard",
        },
        {
          key: "grp",
          label: "USER",
          type: "group",
          children: [
            { key: "2", icon: <UnorderedListOutlined />, label: "List" },
            { key: "3", icon: <FormOutlined />, label: "Resgistertion Form" },
          ],
        },
        {
          key: "pdt",
          label: "PRODUCT",
          type: "group",
          children: [
            { key: "4", icon: <UnorderedListOutlined />, label: "List" },
          ],
        },
      ]}
    />
  );
};

export default MenuItem;
