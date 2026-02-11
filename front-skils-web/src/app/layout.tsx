import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seda & Olivo | Fusión Mediterránea-Japonesa",
  description: "Restaurante de cocina fusión donde el Mediterráneo se encuentra con Tokio. Reserva tu mesa y vive una experiencia gastronómica única.",
  keywords: ["restaurante", "fusión", "mediterráneo", "japonés", "tapas", "reservas", "Madrid"],
  openGraph: {
    title: "Seda & Olivo | Fusión Mediterránea-Japonesa",
    description: "Donde el Sol se encuentra con el Dragón. Cocina fusión de autor.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
