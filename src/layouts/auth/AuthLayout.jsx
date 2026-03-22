import { Outlet } from "react-router-dom";
import { Card, Switch } from "antd";
import { MoonFilled, SunFilled } from "@ant-design/icons";
import { useTheme } from "../../context/ThemeContext";
import "../../css/auth.css";

const AuthLayout = ({ children }) => {
  const { themeMode, toggleTheme } = useTheme();

  return (
    <div className="auth-container">
      <Card className="auth-card">
        {/* Theme Toggle */}
        <div className="toggle">
          <Switch
            checked={themeMode === "dark"}
            onChange={toggleTheme}
            checkedChildren={<MoonFilled className="toggle-icon" />}
            unCheckedChildren={<SunFilled className="toggle-icon" />}
          />
        </div>

        <Outlet />
      </Card>
    </div>
  );
};

export default AuthLayout;
