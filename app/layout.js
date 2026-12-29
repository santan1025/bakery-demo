import './globals.css';
import { site } from '@/lib/site';
import { CartProvider } from '@/lib/cart';
import { DemoBar, Header, Footer, WhatsAppFab } from '@/components/Chrome';
import CartDrawer from '@/components/OrderDrawer';

const t = site.theme;
const fontUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t.headingFont)}&family=${encodeURIComponent(t.bodyFont)}:wght@400;500;600;700&display=swap`;

export const metadata = {
  metadataBase: new URL(site.business.url),
  title: { default: site.seo.title, template: `%s | ${site.business.name}` },
  description: site.seo.description,
  openGraph: { title: site.seo.title, description: site.seo.description, type: 'website' },
  robots: site.demo?.enabled ? { index: false, follow: false } : undefined,
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: t.primary };

const vars = `:root{--primary:${t.primary};--primary-ink:${t.primaryInk};--accent:${t.accent};--second:${t.second || t.soft};--ink:${t.ink};--paper:${t.paper};--soft:${t.soft};--hfont:'${t.headingFont}',Georgia,serif;--bfont:'${t.bodyFont}',system-ui,sans-serif}`;

export default function RootLayout({ children }) {
  const c = site.contact;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Bakery', name: site.business.name, telephone: c.phone,
    address: { '@type': 'PostalAddress', streetAddress: c.addressLines.join(', '), addressCountry: 'IN' },
    url: site.business.url,
  };
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={fontUrl} />
        <style dangerouslySetInnerHTML={{ __html: vars }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>
        <CartProvider>
          <a href="#main" className="skip">Skip to content</a>
          <DemoBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
