import { Drawer, Layout, Menu } from "antd";
import "../../../css/sidebar.css";

import MenuItem from "./MenuItem";

const { Sider } = Layout;

const siderStyle = {
  overflow: "auto",
  height: "100vh",
  position: "sticky",
  insetInlineStart: 0,
  top: 0,
  scrollbarWidth: "thin",
  scrollbarGutter: "stable",
};

const Sidebar = ({ collapsed, setCollapsed, isMobile, setIsMobile }) => {
  return (
    <>
      {/*  Desktop Sidebar */}
      {!isMobile && (
        <Sider
          className="sidebar"
          width={280}
          style={siderStyle}
          trigger={null}
          breakpoint="lg"
          collapsedWidth={isMobile ? 0 : 80}
          onBreakpoint={(broken) => {
            setIsMobile(broken);
            setCollapsed(broken);
          }}
          onCollapse={(collapsed, type) => {
            console.log(collapsed, type);
          }}
          collapsible
          collapsed={collapsed}
        >
          <h2 className="title-logo">{collapsed ? "C" : "CONCEPS"}</h2>
          <MenuItem />
        </Sider>
      )}

      {/*  Mobile Floating Sidebar */}
      {isMobile && (
        <Drawer
         className="sidebar"
          placement="left"
          open={!collapsed}              
          onClose={() => setCollapsed(true)}
          bodyStyle={{ padding: 0 }}
          width={260}
        >
          <h2 className="title-logo">{collapsed ? "C" : "CONCEPS"}</h2>
          <MenuItem isMobile={isMobile} setCollapsed={setCollapsed} />
        </Drawer>
      )}
    </>
  );
};

export default Sidebar;
