import "./globals.css";

export const metadata = {
  title: "AI Representatives",
  description: "Landing Page Example",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-generalSans antialiased bg-white text-neutral-900">
        {children}
      </body>
    </html>
  );
}
