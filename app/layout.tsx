import "./global.css";
import { ReactNode } from "react";
import { Layout } from "antd";
import {Header} from "./components/Header";
import {Footer} from "./components/Footer";
import { Providers } from "./providers";


export const metadata = {
  title: "Movie Explorer",
  description: "Explore and search for movies",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Layout style={{ minHeight: "100vh" }}>
          {/* Header */}
          <Header />
            {/* Content */}
            <Providers>{children}</Providers>
          {/* Footer */}
          <Footer />
        </Layout>
      </body>
    </html>
  );
}
