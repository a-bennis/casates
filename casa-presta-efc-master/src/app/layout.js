import "./globals.css";
import AppLayout from "@/components/layout/AppLayout";

export const metadata = {
  title: "Projet EFC",
  description: "Prospection application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AppLayout>
          {children}
        </AppLayout>
      </body>
    </html>
  );
}
