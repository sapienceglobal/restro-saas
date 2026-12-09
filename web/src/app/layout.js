import "./globals.css";

export const metadata = {
  title: { default: "Sapience RestaurantCloud", template: "%s · Sapience RestaurantCloud" },
  description: "Restaurant websites, ordering, apps and operations — 30 restaurant themes.",
};

/* All theme fonts in one request (same set as the original designs). */
const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@300..800&family=Fraunces:opsz,wght@9..144,500..700&family=JetBrains+Mono:wght@500;600" +
  "&family=Yeseva+One&family=Mulish:wght@400..800&family=Cormorant+Garamond:ital,wght@0,500..700;1,500..700&family=Lato:wght@400;700;900" +
  "&family=Shippori+Mincho:wght@600;700;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Bebas+Neue&family=Barlow:wght@400;500;600;700" +
  "&family=DM+Serif+Display&family=Nunito:wght@400..800&family=Outfit:wght@400..800&family=Lilita+One&family=Rubik:wght@400..700" +
  "&family=Cormorant:wght@400..700&family=Montserrat:wght@300..700&family=Marcellus&family=Noto+Sans:wght@400..700&family=Archivo+Black" +
  "&family=Archivo:wght@400..800&family=Kaushan+Script&family=Pinyon+Script&family=Righteous&family=Space+Grotesk:wght@500;700&family=Prata" +
  "&family=Josefin+Sans:wght@400;600;700&family=Libre+Baskerville:wght@400;700&family=Abril+Fatface&family=Fredoka:wght@500;700&family=Pacifico" +
  "&family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400..700&family=Alfa+Slab+One&family=Work+Sans:wght@400..700&family=Syne:wght@700;800" +
  "&family=Sora:wght@400..800&family=Anton&family=Bitter:wght@700;800&family=Poppins:wght@400;500;600;700&family=Oswald:wght@500;700" +
  "&family=Caveat:wght@600;700&family=Dancing+Script:wght@600;700&family=Yellowtail&family=Satisfy&display=swap";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>{children}</body>
    </html>
  );
}
