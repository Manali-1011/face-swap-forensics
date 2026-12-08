
import "./globals.css";

export const metadata = {
  title: "TRACE X | Digital Forensics",
  description:
    "Face-swap analysis and blockchain-based digital evidence verification.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
