import { Row, Col } from "antd";
import CardHeader from "../../../components/card/CardHeader";
import BarChartComponent from "../../../components/chart/BarChartComponent";
import LineChartComponent from "../../../components/chart/LineChartComponent";
import "../../../css/chart.css"

const DashboardPage = () => {
  return (
    <>
      <CardHeader
        title="Dashboard"
        desc="Central Hub for Personal Customization"
        btnText="View Profile"
      />
      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={12}>
          <BarChartComponent />
        </Col>

        <Col xs={24} lg={12}>
          <LineChartComponent />
        </Col>
      </Row>
    </>
  );
};

export default DashboardPage;
