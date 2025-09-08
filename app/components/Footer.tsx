"use client";

import { Layout } from "antd";

const { Footer: AntFooter } = Layout;

export function Footer() {
  return (
    <AntFooter
      style={{
        textAlign: "center",
        backgroundColor: "#417bcbff",
        color: "white",
        padding: "16px",
        borderRadius: "8px",
        marginTop: "24px",
      }}
    >
      © {new Date().getFullYear()} MyShop — Built with Next.js & Ant Design
    </AntFooter>
  );
}

