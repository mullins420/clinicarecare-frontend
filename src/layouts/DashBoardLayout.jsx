import Sidebar from "@/components/SideBar";
import Navbar from "@/components/NavBar";
import { Outlet } from "react-router";
import MobileNav from "@/components/MobileNav"; // Use absolute import for consistency
import { useAuth } from "@/contextStore/index";

export default function DashboardLayout() {
  const {user} = useAuth();
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 bg-gray-100 border-r">
        <Sidebar user={user} />
      </aside>
              <div className="md:hidden">
          <MobileNav user={user} />
        </div>
      <div className="">
        {/* Desktop Navbar */}
        <div className="hidden md:block">
          <Navbar user={user} />
        </div>

        {/* Mobile Navbar */}


        {/* Main Content */}
        <main className="p-4 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
