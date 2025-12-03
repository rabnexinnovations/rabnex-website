// at the top of app/layout.js
import "./globals.css";

export const metadata = {
  title: "RABNEX Innovations",
  description: "Building the Next Generation of Smart Tech",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
