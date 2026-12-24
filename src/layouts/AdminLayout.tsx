import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#223752]">
      <main className="min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}