import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Download, Search } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";

const AdminNewsletter = () => {
  const navigate = useNavigate();
  const [subscribers, setSubscribers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminToken = localStorage.getItem("admin-token");
    if (!adminToken) {
      navigate("/admin/login");
      return;
    }
    loadSubscribers();
  }, [navigate]);

  const loadSubscribers = async () => {
    try {
      const response = await mockApi.getNewsletterSubscribers();
      if (response.success) {
        setSubscribers(response.data);
      }
    } catch (error) {
      console.error("Error loading subscribers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    toast.success("Subscribers exported successfully");
  };

  const filteredSubscribers = subscribers.filter(sub =>
    sub.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6" data-testid="admin-newsletter">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Newsletter</h1>
            <p className="text-gray-600">Manage newsletter subscribers</p>
          </div>
          <Button
            className="bg-black hover:bg-gray-800 text-white"
            onClick={handleExport}
            data-testid="export-subscribers-button"
          >
            <Download className="mr-2 h-5 w-5" />
            Export CSV
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">Total Subscribers</p>
              <Mail className="h-6 w-6 text-amber-600" />
            </div>
            <p className="text-4xl font-bold text-gray-900">{subscribers.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">This Month</p>
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <p className="text-4xl font-bold text-gray-900">+{Math.floor(subscribers.length * 0.3)}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">Growth Rate</p>
              <Mail className="h-6 w-6 text-green-600" />
            </div>
            <p className="text-4xl font-bold text-gray-900">+12%</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search subscribers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12"
            data-testid="search-subscribers"
          />
        </div>

        {/* Subscribers Table */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Subscribed Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredSubscribers.map((subscriber) => (
                    <tr key={subscriber.id} className="hover:bg-gray-50" data-testid={`subscriber-${subscriber.id}`}>
                      <td className="px-6 py-4 font-medium text-gray-900">#{subscriber.id}</td>
                      <td className="px-6 py-4 text-gray-600">{subscriber.email}</td>
                      <td className="px-6 py-4 text-gray-600">{subscriber.subscribedDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminNewsletter;
