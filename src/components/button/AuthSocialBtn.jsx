import { Button, Divider } from "antd"; 
import { AppleFilled, GoogleOutlined } from "@ant-design/icons";

const AuthSocialBtn = () => {
  return (
    <>
      <div className="auth-social">
        <Button icon={<GoogleOutlined />} style={{ flex: 1 }}>
          Use Google
        </Button>

        <Button icon={<AppleFilled />} style={{ flex: 1 }}>
          Use Apple
        </Button>
      </div>
      <Divider className="auth-devider">OR</Divider>
    </>
  );
};

export default AuthSocialBtn;
