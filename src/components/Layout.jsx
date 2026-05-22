import Navbar from './Navbar'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 pb-16 md:pb-0">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-6">{children}</main>
    </div>
  )
}

export default Layout
