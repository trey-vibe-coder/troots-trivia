import "./globals.css";

export const metadata = {
  title: "The Trivia Game by Troot",
  description: "5 levels of trivia chaos: UT Athletics, Rangers, Dune, Austin TX, Obscure Facts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&family=Bungee+Shade&family=Bangers&family=DotGothic16&family=Silkscreen&family=Comic+Neue:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="theme-arcade">
        {children}
      </body>
    </html>
  );
}
