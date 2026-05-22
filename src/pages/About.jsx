function About() {
  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 md:text-5xl">About</h1>

      <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">¿Qué es esto?</h2>
        <p className="text-gray-600">
          Este proyecto es una aplicación web con múltiples rutas (Home, Galería
          y About) construida con un enfoque mobile-first. Su propósito es
          demostrar una arquitectura limpia y buenas prácticas de desarrollo.
        </p>
      </div>

      <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">Stack técnico</h2>
        <ul className="space-y-2 text-gray-600">
          {[
            'Vite como bundler',
            'React + React Router para el UI y navegación',
            'Tailwind CSS para estilos responsive',
            'Arquitectura modular con componentes y páginas separadas',
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
