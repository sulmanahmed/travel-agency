import { Flex, Menu, Dropdown, Button } from "antd";
import type { MenuProps } from "antd";
import { MenuOutlined } from "@ant-design/icons";

const items: MenuProps["items"] = [
  { key: "home", label: "Home" },
  { key: "destinations", label: "Destinations" },
  { key: "packages", label: "Packages" },
  { key: "honeymoon", label: "Honeymoon Tours" },
  { key: "blog", label: "Blog" },
  { key: "about", label: "About Us" },
  { key: "contact", label: "Contact" },
];

const Navbar = () => (
  <Flex align="center" justify="space-between" className="app-navbar">
    <div className="navbar-logo">Logo</div>

    {/* DESKTOP */}
    <div className="desktop-only">
      <Menu mode="horizontal" items={items} />
    </div>

    {/* MOBILE */}
    <div className="mobile-only">
      <Dropdown menu={{ items }} trigger={["click"]}>
        <Button type="text" icon={<MenuOutlined />} />
      </Dropdown>
    </div>
  </Flex>
);

export default Navbar;
