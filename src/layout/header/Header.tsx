import { Layout } from "antd";
import TopBar from "./TopBar";
import Navbar from "./Navbar";



const Header = () => (
  <Layout.Header className="app-header">
    <TopBar />
    <Navbar />
  </Layout.Header>
);

export default Header;
