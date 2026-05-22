const images = [
  { id: 1, src: 'https://picsum.photos/seed/1/400/300', alt: 'Imagen 1' },
  { id: 2, src: 'https://picsum.photos/seed/2/400/300', alt: 'Imagen 2' },
  { id: 3, src: 'https://picsum.photos/seed/3/400/300', alt: 'Imagen 3' },
  { id: 4, src: 'https://picsum.photos/seed/4/400/300', alt: 'Imagen 4' },
  { id: 5, src: 'https://picsum.photos/seed/5/400/300', alt: 'Imagen 5' },
  { id: 6, src: 'https://picsum.photos/seed/6/400/300', alt: 'Imagen 6' },
]

function Gallery() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-gray-900 md:text-5xl">
        Galería
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {images.map(({ id, src, alt }) => (
          <div
            key={id}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            <img
              src={src}
              alt={alt}
              className="h-48 w-full object-cover"
              loading="lazy"
            />
            <div className="p-3">
              <p className="text-sm text-gray-600">{alt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery
