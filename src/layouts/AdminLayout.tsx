
import { useState } from "react";
import { Menu } from "lucide-react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../features/admin/components/AdminSidebar";

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#223752]">
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="min-h-screen lg:pl-64">
        {/* Mobile menu button */}
        <div className="sticky top-0 z-30 flex h-16 items-center border-b border-gray-200 bg-white px-5 lg:hidden">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-2 text-[#223752] transition hover:bg-gray-100"
            aria-label="Open admin menu"
          >
            <Menu size={22} />
          </button>

          <span className="ml-3 font-semibold">Admin Panel</span>
        </div>

        <div className="p-5 sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
