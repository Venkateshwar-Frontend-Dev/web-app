import { Button } from "antd";

const AuthActionBtn = ({ text }) => {
  return (
    <Button
      type="primary"
      htmlType="submit"
      block
      size="large"
      style={{ marginTop: 20, fontSize: 14 }}
    >
      {text}
    </Button>
  );
};

export default AuthActionBtn;
