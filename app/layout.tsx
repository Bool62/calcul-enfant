import { GameProvider } from "./context/game-context";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <GameProvider>{children}</GameProvider>
      </body>
    </html>
  );
}
