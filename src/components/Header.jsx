import { BookOpen } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-gray-900/50 mb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="text-blue-600 dark:text-blue-400 w-8 h-8" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Biblioteca</h1>
        </div>
        <nav>
          <ul className="flex gap-4 text-gray-600 dark:text-gray-300 font-medium">
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Inicio</li>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Acerca de</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}