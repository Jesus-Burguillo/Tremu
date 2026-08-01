const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="flex justify-between items-center px-5">
        <div className="flex items-center space-x-4">
          <div className="text-white font-bold text-lg">Tremu</div>
          <button className="bg-gray-400 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded cursor-pointer">
            <a href="#">Crear</a>
          </button>
        </div>
        <div className="flex items-center space-x-4">
          <input type="text" placeholder="Buscar..." className="bg-gray-700 text-gray-300 placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 py-1 px-2 rounded-md" />
          <img src="/profile.jpg" alt="Profile" className="w-8 h-8 rounded-full" />
        </div>
      </div>
    </nav>
  )
}

export default Navbar