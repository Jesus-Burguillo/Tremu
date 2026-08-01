import { ArrowLeftToLine, Menu, SquareKanban, Star } from 'lucide-react';

const Sidebar = ({ isSidebarOpen, toggleSidebar }: { isSidebarOpen: boolean; toggleSidebar: () => void }) => {
  // Si la prop isSidebarOpen es false, la sidebar solo muestra un icono hamburguesa
  // Si la prop isSidebarOpen es true, se muestra el sidebar completo
  return isSidebarOpen ? (
    <div className={"h-full bg-gray-800 p-4 text-white w-96"}>
      <div className="flex justify-between items-center space-x-4 mb-4">
        <div className="flex items-center space-x-4">
          <img src="/profile.jpg" alt="Profile" className="w-auto h-auto rounded-md" />
          <h4>John Doe</h4>
        </div>

        {/* Botón para cerrar el sidebar */}
        <button onClick={toggleSidebar} className="text-white font-bold py-2 px-4 rounded cursor-pointer text-2xl ">
          <ArrowLeftToLine size={28} />
        </button>
      </div>
      <ul>
        <li className="flex items-center space-x-2 cursor-pointer hover:bg-gray-700 p-2 rounded">
          <SquareKanban size={28} />
          <span className="ml-2">Tableros</span>
        </li>
        <li className="flex items-center space-x-2 cursor-pointer hover:bg-gray-700 p-2 rounded">
          <Star size={28} />
          <span className="ml-2">Favoritos</span>
        </li>
        <li>Contact</li>
      </ul>
    </div>
  ) : (
    <div className="bg-gray-800 text-white w-16 h-screen flex flex-col items-center justify-start p-4">
      <button onClick={toggleSidebar} className="mb-4 cursor-pointer">
        <Menu size={28} />
      </button>
    </div>
  );
};

export default Sidebar;