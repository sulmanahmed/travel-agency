import { Row, Col, Space } from "antd";
import { PhoneOutlined, MailOutlined } from "@ant-design/icons";

const TopBar = () => (
  <Row justify="space-between" align="middle" className="topbar">
    <Col>
      <Space className="topbar-left">
        <span className="phone">
          <PhoneOutlined />
          <span className="text">+92 321 410 6223</span>
        </span>

        <span className="email">
          <MailOutlined />
          <span className="text">info@pakistantravelplaces.com</span>
        </span>
      </Space>
    </Col>

    <Col className="topbar-right">Login</Col>
  </Row>
);

export default TopBar;
