export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header><nav>Home | About | Blog</nav></header>
        {children}
        <footer>Footer</footer>
      </body>
    </html>
  );
}
