import { site, waLink, telLink } from '@/lib/site';
import { ContactForm, VisitBlock } from '@/components/Contact';
export const metadata = { title: 'Contact & custom orders' };
export default function ContactPage() {
  const c = site.contact;
  return (
    <section className="sec page">
      <div className="wrap">
        <h1>Contact & custom orders</h1>
        <p className="lead">Tell us about your cake and we will reply with a price. Or reach us directly on <a href={waLink('Hi!')} target="_blank" rel="noopener">WhatsApp</a>, call <a href={telLink()}>{c.phone}</a>{c.email && <> or email <a href={`mailto:${c.email}`}>{c.email}</a></>}.</p>
        <ContactForm />
        <h2 className="mt">Find us</h2>
        <VisitBlock />
      </div>
    </section>
  );
}
