import { Flex, Typography } from "antd";
import {
  EnvironmentOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

const features = [
  { icon: <EnvironmentOutlined />, label: "50+ Destinations" },
  { icon: <SafetyCertificateOutlined />, label: "Best Price Guarantee" },
  { icon: <ThunderboltOutlined />, label: "Super Fast Booking" },
];

const FeaturesStrip = () => (
  <Flex
    className="features-strip"
    justify="space-around"
    align="center"
    wrap="wrap"
  >
    {features.map((feature) => (
      <Flex key={feature.label} className="feature-item" align="center" gap={8}>
        {feature.icon}
        <Typography.Text className="feature-text">
          {feature.label}
        </Typography.Text>
      </Flex>
    ))}
  </Flex>
);

export default FeaturesStrip;
