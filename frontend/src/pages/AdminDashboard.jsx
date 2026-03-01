import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-white">InstaTube</div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-300">
              <Icon name="Moon" className="w-5 h-5 text-white" />
            </button>
            <div className="relative">
              <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-300">
                <Icon name="Bell" className="w-5 h-5 text-white" />
              </button>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black/20 backdrop-blur-xl border-t border-white/10 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Safety</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Community</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <Icon name="Twitter" className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <Icon name="Instagram" className="w-5 h-5 text-white" />
              </button>
              <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <Icon name="Facebook" className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-400">
          <p>&copy; 2024 InstaTube. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalVideos: 0,
    totalReports: 0,
    activeUsers: 0
  });
  const [users, setUsers] = useState([]);
  const [contentQueue, setContentQueue] = useState([]);
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data
  const mockAnalytics = {
    totalUsers: 125420,
    totalVideos: 89230,
    totalReports: 342,
    activeUsers: 23450
  };

  const mockUsers = [
    { id: 1, username: 'johndoe', email: 'john@example.com', status: 'active', role: 'user', joinDate: '2024-01-15', reports: 2 },
    { id: 2, username: 'janesmith', email: 'jane@example.com', status: 'active', role: 'user', joinDate: '2024-02-20', reports: 0 },
    { id: 3, username: 'spamuser123', email: 'spam@example.com', status: 'suspended', role: 'user', joinDate: '2024-03-10', reports: 15 },
    { id: 4, username: 'contentcreator', email: 'creator@example.com', status: 'active', role: 'creator', joinDate: '2023-12-01', reports: 1 },
  ];

  const mockContentQueue = [
    { id: 1, videoId: 'vid123', title: 'Summer Vibes', username: 'user1', uploadDate: '2024-03-15', status: 'pending', views: 1200 },
    { id: 2, videoId: 'vid124', title: 'Cooking Tutorial', username: 'chefmaria', uploadDate: '2024-03-14', status: 'pending', views: 3400 },
    { id: 3, videoId: 'vid125', title: 'Dance Challenge', username: 'dancequeen', uploadDate: '2024-03-13', status: 'flagged', views: 8900 },
  ];

  const mockReports = [
    { id: 1, contentId: 'vid123', contentType: 'video', reason: 'Inappropriate content', reporter: 'user456', status: 'open', date: '2024-03-15' },
    { id: 2, contentId: 'usr789', contentType: 'user', reason: 'Harassment', reporter: 'user123', status: 'in-review', date: '2024-03-14' },
    { id: 3, contentId: 'vid124', contentType: 'video', reason: 'Copyright violation', reporter: 'copyrightbot', status: 'resolved', date: '2024-03-13' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // TODO: connect API endpoint using src/config/api.js
        // const [analyticsRes, usersRes, contentRes, reportsRes] = await Promise.all([
        //   fetch(`${API_BASE_URL}${API_ENDPOINTS.ADMIN_ANALYTICS}`),
        //   fetch(`${API_BASE_URL}/api/admin/users`),
        //   fetch(`${API_BASE_URL}/api/admin/content-queue`),
        //   fetch(`${API_BASE_URL}/api/admin/reports`)
        // ]);

        // Mock data loading
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setAnalytics(mockAnalytics);
        setUsers(mockUsers);
        setContentQueue(mockContentQueue);
        setReports(mockReports);
      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleUserAction = (userId, action) => {
    console.log(`${action} user:`, userId);
    // Implement user action logic
  };

  const handleContentAction = (contentId, action) => {
    console.log(`${action} content:`, contentId);
    // Implement content moderation logic
  };

  const handleReportAction = (reportId, action) => {
    console.log(`${action} report:`, reportId);
    // Implement report resolution logic
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" className="w-8 h-8 text-white animate-spin mx-auto mb-4" />
          <p className="text-white">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>

          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-1">
            {[
              { id: 'overview', name: 'Overview', icon: 'BarChart3' },
              { id: 'users', name: 'Users', icon: 'Users' },
              { id: 'content', name: 'Content', icon: 'Video' },
              { id: 'reports', name: 'Reports', icon: 'Flag' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-purple-500 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon name={tab.icon} className="w-4 h-4" />
                {tab.name}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="space-y-8">
            {activeTab === 'overview' && (
              <div>
                {/* Analytics Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm">Total Users</p>
                        <p className="text-2xl font-bold text-white">{analytics.totalUsers.toLocaleString()}</p>
                      </div>
                      <div className="p-3 bg-blue-500/20 rounded-lg">
                        <Icon name="Users" className="w-6 h-6 text-blue-400" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm">Total Videos</p>
                        <p className="text-2xl font-bold text-white">{analytics.totalVideos.toLocaleString()}</p>
                      </div>
                      <div className="p-3 bg-green-500/20 rounded-lg">
                        <Icon name="Video" className="w-6 h-6 text-green-400" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm">Active Reports</p>
                        <p className="text-2xl font-bold text-white">{analytics.totalReports}</p>
                      </div>
                      <div className="p-3 bg-red-500/20 rounded-lg">
                        <Icon name="Flag" className="w-6 h-6 text-red-400" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm">Active Users</p>
                        <p className="text-2xl font-bold text-white">{analytics.activeUsers.toLocaleString()}</p>
                      </div>
                      <div className="p-3 bg-purple-500/20 rounded-lg">
                        <Icon name="Activity" className="w-6 h-6 text-purple-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Platform Analytics Charts */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Growth Trends</h2>
                  <div className="h-64 bg-white/5 rounded-lg flex items-center justify-center">
                    <p className="text-gray-400">Analytics Chart Placeholder</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div>
                <h2 className="text-xl font-semibold text-white mb-4">User Management</h2>
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-white/10">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">User</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Email</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Reports</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {users.map((user) => (
                          <tr key={user.id} className="hover:bg-white/5">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-white font-medium">@{user.username}</div>
                              <div className="text-gray-400 text-sm">Joined {user.joinDate}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-300">{user.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                user.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                              }`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-300">{user.role}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-300">{user.reports}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleUserAction(user.id, 'suspend')}
                                  className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded text-xs hover:bg-yellow-500/30 transition-colors"
                                >
                                  Suspend
                                </button>
                                <button
                                  onClick={() => handleUserAction(user.id, 'ban')}
                                  className="px-3 py-1 bg-red-500/20 text-red-400 rounded text-xs hover:bg-red-500/30 transition-colors"
                                >
                                  Ban
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'content' && (
              <div>
                <h2 className="text-xl font-semibold text-white mb-4">Content Moderation Queue</h2>
                <div className="space-y-4">
                  {contentQueue.map((content) => (
                    <div key={content.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-medium">{content.title}</h3>
                          <p className="text-gray-400 text-sm">by @{content.username} • {content.views.toLocaleString()} views</p>
                          <p className="text-gray-500 text-xs">Uploaded {content.uploadDate}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            content.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            content.status === 'flagged' ? 'bg-red-500/20 text-red-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {content.status}
                          </span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleContentAction(content.videoId, 'approve')}
                              className="px-3 py-1 bg-green-500/20 text-green-400 rounded text-sm hover:bg-green-500/30 transition-colors active:scale-95"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleContentAction(content.videoId, 'reject')}
                              className="px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm hover:bg-red-500/30 transition-colors active:scale-95"
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div>
                <h2 className="text-xl font-semibold text-white mb-4">Reports Panel</h2>
                <div className="space-y-4">
                  {reports.map((report) => (
                    <div key={report.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-white font-medium">{report.reason}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              report.status === 'open' ? 'bg-red-500/20 text-red-400' :
                              report.status === 'in-review' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {report.status}
                            </span>
                          </div>
                          <p className="text-gray-400 text-sm">Content: {report.contentType} • ID: {report.contentId}</p>
                          <p className="text-gray-400 text-sm">Reporter: @{report.reporter} • {report.date}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReportAction(report.id, 'review')}
                            className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded text-sm hover:bg-blue-500/30 transition-colors active:scale-95"
                          >
                            Review
                          </button>
                          <button
                            onClick={() => handleReportAction(report.id, 'resolve')}
                            className="px-3 py-1 bg-green-500/20 text-green-400 rounded text-sm hover:bg-green-500/30 transition-colors active:scale-95"
                          >
                            Resolve
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;