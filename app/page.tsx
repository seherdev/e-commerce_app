"use client";

import { Layout, Menu, Card, Button } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 129.99,
    image: "https://via.placeholder.com/200x150?text=Headphones",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 899.0,
    image: "https://via.placeholder.com/200x150?text=Smartphone",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 59.5,
    image: "https://via.placeholder.com/200x150?text=Mouse",
  },
];

export default function Home() {
  return (
    <Layout className="min-h-screen">
      {/* Header */}
      <Header style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: "20px",
            marginRight: "40px",
          }}
        >
          MyShop
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={["1"]}
          items={[
            { key: "1", label: "Home" },
            { key: "2", label: "Products" },
            { key: "3", label: "Contact" },
          ]}
          style={{ flex: 1 }}
        />
        <Button
          type="primary"
          icon={<ShoppingCartOutlined />}
          style={{ marginLeft: "auto" }}
        >
          Cart
        </Button>
      </Header>

      {/* Content */}
      <Content style={{ padding: "40px" }}>
        <h1 style={{ fontSize: "28px", marginBottom: "24px" }}>
          Featured Products
        </h1>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          {products.map((product) => (
            <Card
              key={product.id}
              hoverable
              cover={<img alt={product.name} src={product.image} />}
              style={{ width: 240 }}
            >
              <Card.Meta title={product.name} description={`$${product.price}`} />
              <Button
                type="primary"
                block
                style={{ marginTop: "12px" }}
                icon={<ShoppingCartOutlined />}
              >
                Add to Cart
              </Button>
            </Card>
          ))}
        </div>
      </Content>

      {/* Footer */}
      <Footer style={{ textAlign: "center" }}>
        © {new Date().getFullYear()} MyShop. All rights reserved.
      </Footer>
    </Layout>
  );
}
