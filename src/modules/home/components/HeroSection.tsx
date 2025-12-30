import { Typography } from "antd";
import ActionButtons from "./ActionButtons";

const { Title, Text } = Typography;

const HeroSection = () => (
  <section className="hero mt-sm-5">
    <div className="hero-content">
      <Text className="hero-subtitle">OPEN YOUR EYES TO</Text>

      <Title className="hero-title">SHANGRI LA</Title>

      <Title level={3} className="hero-tagline">
        The Hidden World
      </Title>

      <ActionButtons />
    </div>
  </section>
);

export default HeroSection;
