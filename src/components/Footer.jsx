import { ExternalLink, Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 mt-12 py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Columna 1: Información de la Actividad */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Code className="text-blue-500 dark:text-blue-400 w-5 h-5" />
            <h3 className="text-white text-lg font-semibold">Sobre la Actividad</h3>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-2">
            <strong>Unidad 3:</strong> Desarrollo de aplicaciones web en los servicios de la nube.
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            <strong>Actividad 3.3:</strong> Aplicación web con base de datos <br/>
            <em>Materia: Conceptualización de servicios en la nube</em>
          </p>
        </div>

        {/* Columna 2: Datos del Alumno */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Desarrollador</h3>
          <ul className="text-sm text-gray-400 space-y-2">
            <li><strong>Alumno:</strong> Pedro J Torres</li>
            <li><strong>Matrícula:</strong> </li>
            <li><strong>Asesor(a):</strong>Rocio Belén Rubio Treviño</li>
            <li><strong>Fecha:</strong> Mayo 2026</li>
          </ul>
        </div>

        {/* Columna 3: Referencias (Rúbrica) */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Referencias</h3>
          <ul className="text-sm text-gray-400 space-y-3">
            <li>
              <a 
                href="https://docs.railway.app/getting-started" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-blue-400 flex items-start gap-2 transition"
              >
                <ExternalLink size={16} className="shrink-0 mt-0.5" /> 
                <span>Railway. Getting Started on Railway. Consultado el 07 de agosto del 2023.</span>
              </a>
            </li>
            <li>
              <a 
                href="https://dashboard.render.com/register" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-blue-400 flex items-start gap-2 transition"
              >
                <ExternalLink size={16} className="shrink-0 mt-0.5" /> 
                <span>Render. Getting Started on Render. Consultado el 07 de agosto del 2023.</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Barra Inferior de Copyright */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-gray-800 dark:border-gray-900 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-2">
        <p>© {new Date().getFullYear()} Biblioteca. Stack: React + Tailwind + Supabase.</p>
        <p>Desarrollado para fines académicos.</p>
      </div>
    </footer>
  );
}