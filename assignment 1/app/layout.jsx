import "./globals.css";

export const metadata = { title: "Pegasus 43" };
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900 overflow-x-hidden">{children}</body>
    </html>
  );
}
