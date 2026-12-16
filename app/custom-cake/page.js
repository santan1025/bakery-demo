import Builder from '@/components/Builder';
export const metadata = { title: 'Design your own cake' };
export default function CustomCakePage() {
  return (
    <section className="sec page band-second">
      <div className="wrap">
        <h1>Design your own cake</h1>
        <p className="lead">Pick a flavour, frosting and topping. The picture and price update as you go. Add it to your order or ask us about it on WhatsApp.</p>
        <Builder />
      </div>
    </section>
  );
}
