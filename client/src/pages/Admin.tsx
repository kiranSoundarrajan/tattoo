// src/pages/Admin.tsx
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Image, 
  Calendar, 
  Mail, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Shield,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/button';

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Mock data for dashboard
  const stats = [
    { icon: <Users className="w-6 h-6" />, label: 'Total Artists', value: '12', change: '+2', color: 'blue' },
    { icon: <Image className="w-6 h-6" />, label: 'Gallery Items', value: '156', change: '+12', color: 'green' },
    { icon: <Calendar className="w-6 h-6" />, label: 'Bookings', value: '48', change: '+8', color: 'purple' },
    { icon: <Mail className="w-6 h-6" />, label: 'Messages', value: '23', change: '-3', color: 'orange' },
    { icon: <DollarSign className="w-6 h-6" />, label: 'Revenue', value: '$12,560', change: '+24%', color: 'red' },
    { icon: <TrendingUp className="w-6 h-6" />, label: 'Growth', value: '38%', change: '+5%', color: 'teal' },
  ];

  const recentBookings = [
    { id: 1, name: 'John Doe', service: 'Custom Sleeve', date: '2024-01-20', time: '2:00 PM', status: 'Confirmed' },
    { id: 2, name: 'Sarah Smith', service: 'Cover-up', date: '2024-01-21', time: '11:00 AM', status: 'Pending' },
    { id: 3, name: 'Mike Johnson', service: 'Consultation', date: '2024-01-22', time: '3:30 PM', status: 'Confirmed' },
    { id: 4, name: 'Emma Wilson', service: 'Flash Tattoo', date: '2024-01-23', time: '1:00 PM', status: 'Completed' },
  ];

  const recentMessages = [
    { id: 1, name: 'Alex Turner', email: 'alex@example.com', subject: 'Tattoo Inquiry', time: '2 hours ago', read: false },
    { id: 2, name: 'Taylor Swift', email: 'taylor@example.com', subject: 'Cover-up Consultation', time: '5 hours ago', read: true },
    { id: 3, name: 'Chris Evans', email: 'chris@example.com', subject: 'Custom Design', time: '1 day ago', read: true },
    { id: 4, name: 'Jennifer Lopez', email: 'jennifer@example.com', subject: 'Portrait Tattoo', time: '2 days ago', read: true },
  ];

  const handleLogout = () => {
    // Handle logout logic
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gray-900 text-white transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold">
            <span className="text-red-500">Ink</span> Admin
          </h1>
          <p className="text-gray-400 text-sm">Tattoo Studio Dashboard</p>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'dashboard' ? 'bg-red-600 text-white' : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <TrendingUp className="w-5 h-5 mr-3" />
            Dashboard
          </button>
          
          <button
            onClick={() => setActiveTab('artists')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'artists' ? 'bg-red-600 text-white' : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <Users className="w-5 h-5 mr-3" />
            Artists
          </button>
          
          <button
            onClick={() => setActiveTab('gallery')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'gallery' ? 'bg-red-600 text-white' : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <Image className="w-5 h-5 mr-3" />
            Gallery
          </button>
          
          <button
            onClick={() => setActiveTab('bookings')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'bookings' ? 'bg-red-600 text-white' : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <Calendar className="w-5 h-5 mr-3" />
            Bookings
          </button>
          
          <button
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'messages' ? 'bg-red-600 text-white' : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <Mail className="w-5 h-5 mr-3" />
            Messages
          </button>
          
          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'settings' ? 'bg-red-600 text-white' : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <Shield className="w-5 h-5 mr-3" />
            Settings
          </button>
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Menu Toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Search & User Info */}
            <div className="flex items-center space-x-4 ml-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-64 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="font-medium text-gray-900">Admin User</div>
                  <div className="text-sm text-gray-600">Super Admin</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">
                  A
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening with your tattoo studio today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
              >
                <div className={`w-12 h-12 rounded-full bg-${stat.color}-100 flex items-center justify-center text-${stat.color}-600 mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm mb-2">{stat.label}</div>
                <div className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} this month
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recent Bookings & Messages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Bookings */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">{booking.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-700">{booking.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-gray-900">{booking.date}</div>
                          <div className="text-gray-500 text-sm">{booking.time}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                            booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Messages */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Recent Messages</h2>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200">
                {recentMessages.map((message) => (
                  <div key={message.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-medium text-gray-900">{message.name}</div>
                        <div className="text-gray-500 text-sm">{message.email}</div>
                      </div>
                      {!message.read && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">New</span>
                      )}
                    </div>
                    <div className="text-gray-900 font-medium mb-1">{message.subject}</div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {message.time}
                      </div>
                      <Button size="sm">Reply</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="w-full" leftIcon={<Users className="w-5 h-5" />}>
                Add New Artist
              </Button>
              <Button className="w-full" leftIcon={<Image className="w-5 h-5" />}>
                Upload Gallery Item
              </Button>
              <Button className="w-full" leftIcon={<Calendar className="w-5 h-5" />}>
                Manage Bookings
              </Button>
              <Button className="w-full" leftIcon={<Mail className="w-5 h-5" />}>
                Check Messages
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;