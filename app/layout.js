import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Schedly",
  description: "Calendly-like scheduling platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}