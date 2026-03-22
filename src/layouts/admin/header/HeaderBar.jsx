import { useEffect, useState } from "react";
import { Button, Flex, Layout } from "antd";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import "../../../css/headerbar.css";
import HeaderAction from "./HeaderAction";
import Bredcrumbs from "./Bredcrumbs";
import HeaderMenuBar from "./HeaderMenuBar";

const { Header } = Layout;

const HeaderBar = ({ collapsed, setCollapsed, isMobile }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <Header className={`headerbar ${scrolled ? "scrolled" : ""}`}>
      {!isMobile && (
        <Button
          className="float-menu-toggle"
          type="text"
          icon={collapsed ? <ArrowRightOutlined /> : <ArrowLeftOutlined />}
          onClick={() => setCollapsed(!collapsed)}
        />
      )}
      <Flex justify="space-between" align="center">
        {!isMobile ? (
          <Bredcrumbs />
        ) : (
          <HeaderMenuBar collapsed={collapsed} setCollapsed={setCollapsed} />
        )}
        <HeaderAction isMobile={isMobile} />
      </Flex>
    </Header>
  );
};

export default HeaderBar;
