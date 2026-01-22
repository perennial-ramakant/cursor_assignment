import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, ShoppingCart, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import mockApi from "@/services/mockApi";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check admin authentication
    const adminToken = localStorage.getItem("admin-token");
    if (!adminToken) {
      navigate("/admin/login");
      return;
    }

    loadStats();
  }, [navigate]);

  const loadStats = async () => {
    try {
      const response = await mockApi.getDashboardStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96" data-testid="loading">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8" data-testid="admin-dashboard">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your store.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Revenue */}
          <div className="bg-white rounded-none p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-300" data-testid="total-revenue">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-black rounded-none p-3 transition-transform duration-300 hover:scale-105">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <ArrowUpRight className="h-4 w-4" />
                <span>12.5%</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Revenue</p>
            <p className="text-3xl font-bold text-gray-900">₹{stats?.totalRevenue?.toLocaleString() || 0}</p>
          </div>

          {/* Total Orders */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100" data-testid="total-orders">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-black rounded-none p-3 transition-transform duration-300 hover:scale-105">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-blue-600 text-sm font-medium">
                <ArrowUpRight className="h-4 w-4" />
                <span>8.2%</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Orders</p>
            <p className="text-3xl font-bold text-gray-900">{stats?.totalOrders || 0}</p>
          </div>

          {/* Total Products */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100" data-testid="total-products">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-black rounded-none p-3 transition-transform duration-300 hover:scale-105">
                <Package className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-purple-600 text-sm font-medium">
                <ArrowUpRight className="h-4 w-4" />
                <span>5.1%</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Products</p>
            <p className="text-3xl font-bold text-gray-900">{stats?.totalProducts || 0}</p>
          </div>

          {/* Total Users */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100" data-testid="total-users">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-black rounded-none p-3 transition-transform duration-300 hover:scale-105">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-amber-600 text-sm font-medium">
                <ArrowUpRight className="h-4 w-4" />
                <span>15.3%</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Users</p>
            <p className="text-3xl font-bold text-gray-900">{stats?.totalUsers || 0}</p>
          </div>
        </div>

        {/* Order Status Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Status Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-yellow-50 rounded-xl">
              <p className="text-4xl font-bold text-yellow-600 mb-2">{stats?.pendingOrders || 0}</p>
              <p className="text-gray-600 font-medium">Pending Orders</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <p className="text-4xl font-bold text-blue-600 mb-2">{stats?.shippedOrders || 0}</p>
              <p className="text-gray-600 font-medium">Shipped Orders</p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <p className="text-4xl font-bold text-green-600 mb-2">{stats?.deliveredOrders || 0}</p>
              <p className="text-gray-600 font-medium">Delivered Orders</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => navigate("/admin/products")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-amber-500 hover:bg-amber-50 transition-all text-center"
              data-testid="manage-products-button"
            >
              <Package className="h-8 w-8 text-amber-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Manage Products</p>
            </button>
            <button
              onClick={() => navigate("/admin/orders")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-center"
              data-testid="view-orders-button"
            >
              <ShoppingCart className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">View Orders</p>
            </button>
            <button
              onClick={() => navigate("/admin/categories")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all text-center"
              data-testid="manage-categories-button"
            >
              <Package className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Manage Categories</p>
            </button>
            <button
              onClick={() => navigate("/admin/users")}
              className="p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all text-center"
              data-testid="view-users-button"
            >
              <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">View Users</p>
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
