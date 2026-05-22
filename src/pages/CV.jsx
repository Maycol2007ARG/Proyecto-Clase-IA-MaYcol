import { useState } from 'react'
import { generateCVData } from '../lib/randomData'

function CV() {
  const [data] = useState(() => generateCVData('Maicol Acuña'))

  return (
    <div className="relative min-h-screen pb-16 md:pb-0"
      style={{
        backgroundImage: `url('https://flagcdn.com/w1920/ar.png'), url('https://flagcdn.com/w1920/py.png')`,
        backgroundSize: '50% 100%, 50% 100%',
        backgroundPosition: 'left center, right center',
        backgroundRepeat: 'no-repeat',
      }}>
      <div className="absolute inset-0 bg-red-600/50" />
      <div className="relative z-10 mx-auto max-w-4xl space-y-6 px-4 py-8">
        <div className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:gap-6">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
            alt={data.name}
            className="h-32 w-32 rounded-full border-4 border-blue-100 object-cover"
          />
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">{data.name}</h1>
            <p className="mt-1 text-lg text-blue-600">{data.title}</p>
            <p className="mt-1 text-sm text-gray-500">{data.location}</p>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">Contacto</h2>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span>✉️ {data.email}</span>
            <span>📞 {data.phone}</span>
            <span>📍 {data.location}</span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Experiencia</h2>
          <div className="space-y-4">
            {data.experience.map((exp, i) => (
              <div key={i}>
                <div className="flex flex-col justify-between sm:flex-row sm:items-center">
                  <h3 className="font-medium text-gray-900">{exp.role}</h3>
                  <span className="text-sm text-gray-500">{exp.period}</span>
                </div>
                <p className="mt-1 text-sm text-gray-600">{exp.company}</p>
                <p className="mt-1 text-sm text-gray-500">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Educación</h2>
          <div className="space-y-3">
            {data.education.map((edu, i) => (
              <div key={i}>
                <h3 className="font-medium text-gray-900">{edu.degree}</h3>
                <p className="text-sm text-gray-600">{edu.institution}</p>
                <p className="text-sm text-gray-500">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Habilidades</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CV
