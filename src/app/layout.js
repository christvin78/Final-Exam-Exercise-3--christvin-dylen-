import "./globals.css";
import "antd/dist/reset.css";
import { AppProvider } from "./context/AppContext";
import { ConfigProvider } from "antd";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <ConfigProvider>{children}</ConfigProvider>
        </AppProvider>
      </body>
    </html>
  );
}
