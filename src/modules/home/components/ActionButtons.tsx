import { Button, Space } from "antd";
import { PhoneOutlined, WhatsAppOutlined } from "@ant-design/icons";

const ActionButtons = () => (
  <Space size="middle" style={{ marginTop: 24 }}>
    <Button
      type="primary"
      size="large"
      icon={<PhoneOutlined />}
      style={{ background: "#22c55e" }}
    >
      Call Now
    </Button>

    <Button
      size="large"
      icon={<WhatsAppOutlined />}
      style={{ background: "#f59e0b", color: "#fff" }}
    >
      Whatsapp
    </Button>
  </Space>
);

export default ActionButtons;
