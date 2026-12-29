import Gallery from '@/components/Gallery';
export const metadata = { title: 'Gallery' };
export default function GalleryPage() {
  return (
    <section className="sec page">
      <div className="wrap">
        <h1>Gallery</h1>
        <p className="lead">A few of our cakes. Tap a photo to see it bigger.</p>
        <Gallery />
      </div>
    </section>
  );
}
