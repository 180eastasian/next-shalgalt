import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Scammnii delguur xD",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/favorites">Favorites</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}
