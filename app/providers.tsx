"use client";

import { ConfigProvider, theme } from "antd";
import React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm, // light mode
        // algorithm: theme.darkAlgorithm, // dark mode için
      }}
    >
      {children}
    </ConfigProvider>
  );
}
