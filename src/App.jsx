import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import { Trash2, Edit, PlusCircle, AlertCircle } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import BookModal from './components/BookModal';
import ConfirmModal from './components/ConfirmModal';
import SearchBar from './components/SearchBar';

export default function App() {
  const [libros, setLibros] = useState([]);
  const [filteredLibros, setFilteredLibros] = useState([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookToEdit, setBookToEdit] = useState(null);
  const [globalError, setGlobalError] = useState(null);

  const [deleteConfig, setDeleteConfig] = useState({ isOpen: false, id: null });
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchLibros = async () => {
    setGlobalError(null);
    const { data, error } = await supabase.from('libros').select('*').order('id', { ascending: true });
    
    if (error) {
      setGlobalError('No se pudo conectar con la base de datos. Intenta recargar la página.');
    } else if (data) {
      setLibros(data);
      setFilteredLibros(data);
    }
  };

  useEffect(() => {
    let ignore = false;
    
    async function loadInitialData() {
      const { data, error } = await supabase.from('libros').select('*').order('id', { ascending: true });
      if (!ignore) {
        if (error) setGlobalError('Error al cargar la biblioteca inicial.');
        else if (data) {
          setLibros(data);
          setFilteredLibros(data); 
        }
      }
    }
    
    loadInitialData();
    return () => { ignore = true; };
  }, []);

  const requestDelete = (id) => {
    setDeleteConfig({ isOpen: true, id });
  };

  const executeDelete = async () => {
    setIsDeleting(true);
    setGlobalError(null);
    
    const { error } = await supabase.from('libros').delete().eq('id', deleteConfig.id);
    
    setIsDeleting(false);
    
    if (error) {
      setGlobalError('Hubo un problema al intentar eliminar el registro.');
      setDeleteConfig({ isOpen: false, id: null });
    } else {
      setDeleteConfig({ isOpen: false, id: null });
      fetchLibros(); 
    }
  };

  const openModalForCreate = () => {
    setBookToEdit(null);
    setIsModalOpen(true);
  };

  const openModalForEdit = (libro) => {
    setBookToEdit(libro);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header />
      
      <main className="grow max-w-7xl mx-auto px-4 w-full">
        
        {globalError && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border-l-4 border-red-600 dark:border-red-500 text-red-800 dark:text-red-300 flex items-center gap-3 rounded shadow-sm">
            <AlertCircle size={24} />
            <p className="font-medium">{globalError}</p>
          </div>
        )}

        <SearchBar 
          libros={libros} 
          onSelect={(libro) => setFilteredLibros([libro])} 
          onClear={() => setFilteredLibros(libros)} 
        />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            {filteredLibros.length === libros.length 
              ? `Catálogo completo (${libros.length})` 
              : `Resultados encontrados (${filteredLibros.length})`
            }
          </h2>
          <button onClick={openModalForCreate} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition cursor-pointer shadow-sm font-medium">
            <PlusCircle size={20} /> Agregar Libro
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredLibros.map((libro) => (
            <div key={libro.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden flex flex-col border border-gray-200 dark:border-gray-700 hover:shadow-md hover:-translate-y-1 transition duration-200">
              <img 
                src={libro.portada_url || 'https://via.placeholder.com/300x400?text=Sin+Portada'} 
                alt={libro.titulo} 
                className="h-56 w-full object-cover" 
              />
              <div className="p-5 grow flex flex-col">
                <h3 className="font-bold text-lg leading-tight mb-1 text-gray-900 dark:text-white">{libro.titulo}</h3>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">{libro.autor} <span className="text-gray-400 dark:text-gray-500 font-normal">• {libro.year}</span></p>
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-4 grow">{libro.descripcion}</p>
                
                <div className="flex justify-end gap-2 border-t border-gray-100 dark:border-gray-700 pt-4 mt-auto">
                  <button onClick={() => openModalForEdit(libro)} className="p-2 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-gray-700/50 hover:bg-blue-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition">
                    <Edit size={18} />
                  </button>
                  <button onClick={() => requestDelete(libro.id)} className="p-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-gray-700/50 hover:bg-red-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredLibros.length === 0 && !globalError && (
          <div className="text-center text-gray-500 dark:text-gray-400 py-20">
            <p className="text-lg">No hay libros para mostrar en esta vista.</p>
          </div>
        )}
      </main>

      <Footer />
      
      {isModalOpen && (
        <BookModal 
          onClose={() => setIsModalOpen(false)} 
          bookToEdit={bookToEdit}
          onSaveSuccess={fetchLibros}
        />
      )}

      <ConfirmModal 
        isOpen={deleteConfig.isOpen}
        title="Eliminar Libro"
        message="¿Estás seguro de que deseas eliminar este libro? Esta acción no se puede deshacer."
        onConfirm={executeDelete}
        onCancel={() => setDeleteConfig({ isOpen: false, id: null })}
        isProcessing={isDeleting}
      />
    </div>
  );
}