import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrasilLocal",
  description: "Explore passeios, hospedagens, shows e serviços locais.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}

        <div id="google_translate_element" className="sr-only" />

        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              new google.translate.TranslateElement({
                pageLanguage: 'pt',
                includedLanguages: 'pt,en,es,fr',
                autoDisplay: false
              }, 'google_translate_element');
            }
          `}
        </Script>

        <Script
          src="https://google.com"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
