export const metadata = {
  title: "P?rsh?ndetje",
  description: "Simple multilingual greeting app"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
