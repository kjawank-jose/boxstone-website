import '../styles/globals.css';
import Logo from '@/components/logo';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center">
                <Logo />
                <span className="ml-3 text-2xl font-bold text-gray-900">Box Stone</span>
              </div>
              <nav className="hidden md:block">
                <ul className="flex space-x-8">
                  <li>
                    <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                      Inicio
                    </a>
                  </li>
                  <li>
                    <a href="/services" className="text-gray-700 hover:text-blue-600 font-medium">
                      Servicios
                    </a>
                  </li>
                  <li>
                    <a href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
                      Contacto
                    </a>
                  </li>
                </ul>
              </nav>
              <button className="md:hidden text-gray-700">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>
        <main>
          {children}
        </main>
        <footer className="bg-gray-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-lg">© {new Date().getFullYear()} Box Stone. Todos los derechos reservados.</p>
              <p className="mt-2 text-gray-400">Transformando ideas en código</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}