import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Info, 
  Mail, 
  HelpCircle, 
  FileText, 
  Shield, 
  Truck, 
  ArrowRight,
  User,
  LogOut
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import AppLayout from "@/components/layouts/AppLayout";
import { toast } from "sonner";

const MorePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const menuItems = [
    {
      title: "About Us",
      icon: Info,
      path: "/about",
      testId: "more-about",
    },
    {
      title: "Contact Us",
      icon: Mail,
      path: "/contact",
      testId: "more-contact",
    },
    {
      title: "Help & Support",
      icon: HelpCircle,
      path: "#",
      testId: "more-help",
    },
    {
      title: "Privacy Policy",
      icon: Shield,
      path: "#",
      testId: "more-privacy",
    },
    {
      title: "Terms of Service",
      icon: FileText,
      path: "#",
      testId: "more-terms",
    },
    {
      title: "Shipping Policy",
      icon: Truck,
      path: "#",
      testId: "more-shipping",
    },
  ];

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">More</h1>
          {isAuthenticated() && user && (
            <p className="text-gray-600 mt-1">{user.name || user.email}</p>
          )}
        </div>

        {/* User Section */}
        {isAuthenticated() ? (
          <div className="px-4 py-6 border-b border-gray-200">
            <Link
              to="/profile"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="bg-black rounded-full p-2">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">My Profile</p>
                  <p className="text-sm text-gray-600">View and edit your profile</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400" />
            </Link>
          </div>
        ) : (
          <div className="px-4 py-6 border-b border-gray-200">
            <Button
              onClick={() => navigate("/login")}
              className="w-full bg-black hover:bg-gray-800 text-white h-12"
            >
              Login to Your Account
            </Button>
          </div>
        )}

        {/* Menu Items */}
        <div className="px-4 py-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const Component = item.path === "#" ? "button" : Link;
            const props = item.path === "#" 
              ? { onClick: () => toast.info("Coming soon") }
              : { to: item.path };

            return (
              <Component
                key={index}
                {...props}
                className="flex items-center justify-between p-4 mb-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                data-testid={item.testId}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="h-5 w-5 text-gray-700" />
                  <span className="font-medium text-gray-900">{item.title}</span>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </Component>
            );
          })}
        </div>

        {/* Logout */}
        {isAuthenticated() && (
          <div className="px-4 py-4 mt-4">
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full h-12 border-red-200 text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-5 w-5 mr-2" />
              Logout
            </Button>
          </div>
        )}

        {/* App Info */}
        <div className="px-4 py-8 text-center">
          <p className="text-sm text-gray-500">
            Navya Clothingo
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Version 1.0.0
          </p>
        </div>
      </div>
    </AppLayout>
  );
};

export default MorePage;

