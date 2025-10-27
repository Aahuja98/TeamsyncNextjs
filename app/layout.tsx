import "./globals.css";
import Layout from "./Layout/index";

export default function RootLayout({}: Readonly<{}>) {
  return (
    <html lang="en">
      <body>
        <Layout />
      </body>
    </html>
  );
}
