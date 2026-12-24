
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Image,
  ArrowUpRight,
  X,
} from "lucide-react";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Articles",
    path: "/admin/articles",
    icon: FileText,
    end: false,
  },
  {
    label: "Media Library",
    path: "/admin/media",
    icon: Image,
    end: false,
  },
];

export default function AdminSidebar({
  isOpen,
  onClose,
}: AdminSidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
         className="fixed inset-0 z-40 bg-[#223752]/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#223752] text-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <p className="text-xl font-bold tracking-wide">IJ Admin</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
              Content Management
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#D2223E] text-white shadow-lg shadow-black/10"
                        : "text-white/65 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <Link
            to="/"
            className="flex items-center justify-between rounded-lg px-3 py-3 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            Back to Website
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </aside>
    </>
  );
}
