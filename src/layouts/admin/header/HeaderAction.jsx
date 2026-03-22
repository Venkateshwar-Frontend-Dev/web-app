import { Avatar, Flex } from "antd";
import avatar from "../../../assets/avatar.jpg";
import { LogoutOutlined, MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";

const HeaderAction = ({ isMobile }) => {
  const { themeMode, toggleTheme } = useTheme();
  return (
    <Flex justify="space-between" align="center" gap={isMobile ? 15 : 24}>
      <Link to={"/"}>
        <LogoutOutlined className="head-action-icon" />
      </Link>
      {themeMode === "dark" ? (
        <SunOutlined className="head-action-icon" onClick={toggleTheme} />
      ) : (
        <MoonOutlined className="head-action-icon" onClick={toggleTheme} />
      )}
      <Avatar
        size={35}
        src={<img draggable={false} src={avatar} alt="avatar" />}
      />
    </Flex>
  );
};

export default HeaderAction;
