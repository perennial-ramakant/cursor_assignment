import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, FolderTree, ShoppingCart, Users, Mail, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin-token");
    navigate("/admin/login");
  };

  const navItems = [
    { path: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/admin/homepage", icon: Home, label: "Main Page" },
    { path: "/admin/products", icon: Package, label: "Products" },
    { path: "/admin/categories", icon: FolderTree, label: "Categories" },
    { path: "/admin/orders", icon: ShoppingCart, label: "Orders" },
    { path: "/admin/users", icon: Users, label: "Users" },
    { path: "/admin/newsletter", icon: Mail, label: "Newsletter" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-gray-900 text-white z-50 transition-all duration-300 shadow-lg">
        <div className="p-6">
          <Link to="/admin" className="block">
            <h1 className="text-2xl font-bold text-white">
              Navya Admin
            </h1>
          </Link>
        </div>

        <nav className="px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-none transition-all duration-300 ease-out ${
                  isActive
                    ? "bg-black text-white shadow-sm"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white hover:translate-x-1"
                }`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white"
            onClick={handleLogout}
            data-testid="logout-button"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8 transition-all duration-300">
        <div className="animate-fadeIn">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
