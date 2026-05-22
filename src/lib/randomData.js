function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

const names = [
  'Carlos Mendoza', 'Ana García', 'Luis Fernández', 'María Martínez',
  'Jorge Rodríguez', 'Sofía López', 'Diego Ramírez', 'Valentina Torres',
  'Andrés Herrera', 'Camila Vargas',
]

const titles = ['Profesor de matemática']

const emails = ['gmail.com', 'outlook.com', 'protonmail.com', 'empresa.com']
const cities = [
  'Madrid, España', 'CDMX, México', 'Bogotá, Colombia',
  'Buenos Aires, Argentina', 'Santiago, Chile', 'Lima, Perú',
]

const companies = [
  { name: 'Colegio Nacional', role: 'Profesor de matemática' },
  { name: 'Instituto San José', role: 'Docente de matemáticas' },
  { name: 'Liceo Moderno', role: 'Profesor de álgebra' },
  { name: 'Escuela Técnica', role: 'Docente de cálculo' },
  { name: 'Academia Newton', role: 'Tutor de matemáticas' },
  { name: 'Centro Educativo', role: 'Profesor de geometría' },
]

const universities = [
  { name: 'Universidad Nacional', degree: 'Licenciatura en Matemáticas' },
  { name: 'Universidad Pedagógica', degree: 'Docencia en Matemáticas' },
  { name: 'Instituto de Ciencias', degree: 'Matemática Aplicada' },
]

const allSkills = [
  'Álgebra', 'Geometría', 'Cálculo Diferencial', 'Cálculo Integral',
  'Estadística', 'Probabilidad', 'Trigonometría', 'Álgebra Lineal',
  'Ecuaciones Diferenciales', 'Didáctica', 'Evaluación Educativa',
  'Planificación Curricular', 'Excel', 'GeoGebra', 'Python',
]

function randomDate(start, end) {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  const m = d.toLocaleString('es', { month: 'long' })
  return `${m} ${d.getFullYear()}`
}

function generateExperience() {
  const count = 2 + Math.floor(Math.random() * 2)
  const shuffled = [...companies].sort(() => Math.random() - 0.5)
  const now = new Date()
  return shuffled.slice(0, count).map((c, i) => {
    const end = i === 0 ? now : new Date(now.getFullYear() - i * 2, 0)
    const start = new Date(end.getFullYear() - 1 - Math.floor(Math.random() * 2), 0)
    return {
      company: c.name,
      role: c.role,
      period: `${randomDate(new Date(2018, 0), start)} — ${i === 0 ? 'Actualidad' : randomDate(start, end)}`,
      description: `Responsable de la enseñanza de matemáticas en niveles secundario y superior. Elaboración de planes de clase, evaluación de estudiantes y participación en actividades académicas y extracurriculares.`,
    }
  })
}

function generateEducation() {
  const count = 1 + Math.floor(Math.random() * 2)
  const shuffled = [...universities].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count).map((u) => ({
    institution: u.name,
    degree: u.degree,
    year: `${2010 + Math.floor(Math.random() * 12)} — ${2014 + Math.floor(Math.random() * 8)}`,
  }))
}

function generateSkills() {
  const count = 6 + Math.floor(Math.random() * 5)
  return [...allSkills].sort(() => Math.random() - 0.5).slice(0, count)
}

export function generateCVData(customName) {
  const name = customName || pick(names)
  const [first] = name.toLowerCase().split(' ')
  return {
    name,
    title: pick(titles),
    email: `${first}.${Date.now().toString(36)}@${pick(emails)}`,
    phone: `+34 6${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`,
    location: pick(cities),
    experience: generateExperience(),
    education: generateEducation(),
    skills: generateSkills(),
  }
}
