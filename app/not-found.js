import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="sec page"><div className="wrap center">
      <h1>This page is not on the menu</h1>
      <p className="lead">The link may be old. Try the menu instead.</p>
      <Link className="btn" href="/menu/">Go to the menu</Link>
    </div></section>
  );
}
