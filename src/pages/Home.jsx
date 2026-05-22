function Home() {
  return (
    <section className="flex flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-3xl font-bold text-gray-900 md:text-5xl">
        Bienvenido a mi-app-web
      </h1>
      <p className="max-w-md text-gray-600">
        Una aplicación mobile-first construida con Vite, React, React Router y
        Tailwind CSS. Navega por las secciones usando el menú inferior.
      </p>
      <div className="flex gap-4">
        <a
          href="/gallery"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
        >
          Ver Galería
        </a>
        <a
          href="/about"
          className="rounded-lg border border-gray-300 px-6 py-3 text-gray-700 transition-colors hover:bg-gray-100"
        >
          Más Info
        </a>
      </div>
      <div className="mt-8 grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { title: '3 Rutas', desc: 'Home, Galería y About' },
          { title: 'Responsive', desc: 'Diseño mobile-first' },
          { title: 'Tailwind CSS', desc: 'Estilos utilitarios' },
        ].map(({ title, desc }) => (
          <div
            key={title}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Home
