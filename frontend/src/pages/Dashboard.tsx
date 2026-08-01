import Board from "@/components/board/Board"
import Navbar from "@/components/layout/Navbar"
import Sidebar from "@/components/layout/Sidebar"
import { useState } from "react";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  function toggleSidebar() {
    setIsSidebarOpen((prev: boolean) => !prev)
  }

  return (

    <div>
      < Navbar />
      <div className="flex flex-row h-screen">
        <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <Board />
      </div>

    </div>
  )
}

export default Dashboard