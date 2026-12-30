export const metadata = { title: "Muhammad Fikri Haikal Ariadma" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
