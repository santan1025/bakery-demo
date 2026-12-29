import { MenuBrowser } from '@/components/Menu';
export const metadata = { title: 'Menu & prices' };
export default function MenuPage() {
  return (
    <section className="sec page">
      <div className="wrap">
        <h1>Menu & prices</h1>
        <p className="lead">Pick a size, tap Add, choose your day, then send the whole order to us on WhatsApp.</p>
        <MenuBrowser />
      </div>
    </section>
  );
}
