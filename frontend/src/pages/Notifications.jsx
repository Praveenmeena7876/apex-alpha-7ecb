import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const mockNotifications = [
    {
      id: 1,
      type: 'like',
      user: { name: 'Sarah Wilson', username: 'sarah_w', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format' },
      action: 'liked your video',
      content: 'Epic Dance Battle 🔥',
      timestamp: '2m ago',
      isRead: false,
      videoId: 123
    },
    {
      id: 2,
      type: 'comment',
      user: { name: 'Mike Johnson', username: 'mike_j', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format' },
      action: 'commented',
      content: 'This is amazing! Keep it up 👏',
      timestamp: '15m ago',
      isRead: false,
      videoId: 124
    },
    {
      id: 3,
      type: 'follow',
      user: { name: 'Emma Davis', username: 'emma_d', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format' },
      action: 'started following you',
      content: '',
      timestamp: '1h ago',
      isRead: true,
      followsYou: true
    },
    {
      id: 4,
      type: 'like',
      user: { name: 'Alex Chen', username: 'alex_c', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format' },
      action: 'liked your video',
      content: 'Quick Pasta Recipe 🍝',
      timestamp: '3h ago',
      isRead: true,
      videoId: 125
    },
    {
      id: 5,
      type: 'comment',
      user: { name: 'Lisa Brown', username: 'lisa_b', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format' },
      action: 'replied to your comment',
      content: 'Thanks for the tip! Really helpful',
      timestamp: '5h ago',
      isRead: true,
      videoId: 126
    }
  ];

  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.isRead).length);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // TODO: connect API endpoint using src/config/api.js
    setTimeout(() => {
      setNotifications([...mockNotifications]);
      setIsRefreshing(false);
    }, 1000);
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const getIcon = (type) => {
    const icons = {
      like: 'Heart',
      comment: 'MessageCircle',
      follow: 'UserPlus'
    };
    return icons[type] || 'Bell';
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true;
    return n.type === activeTab.slice(0, -1);
  });

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              className={`p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 ${isRefreshing ? 'animate-spin' : ''}`}
            >
              <Icon name="RotateCcw" className="w-5 h-5 text-white" />
            </button>
            <h1 className="text-xl font-bold text-white">Notifications</h1>
            {unreadCount > 0 && (
              <span className="px-2 py-1 bg-[#00D4FF] text-black text-xs font-bold rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300">
              <Icon name="Settings" className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-gradient-to-br from-[#050506] via-[#1A1A1A] to-[#050506] pt-20 pb-24">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['all', 'likes', 'comments', 'follows'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full capitalize font-medium transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#00D4FF] text-white'
                      : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {tab}
                  {tab === 'all' && unreadCount > 0 && (
                    <span className="ml-2 px-2 py-0.5 bg-white/20 text-white text-xs rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12">
                <Icon name="BellOff" className="w-16 h-16 text-white/40 mx-auto mb-4" />
                <p className="text-white/60 mb-2">No notifications yet</p>
                <p className="text-white/40 text-sm">When people interact with your content, you'll see it here</p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                    notification.isRead
                      ? 'bg-white/5 border-white/10 hover:bg-white/10'
                      : 'bg-[#5E6AD2]/10 border-[#5E6AD2]/30 hover:bg-[#5E6AD2]/20'
                  }`}
                >
                  <div className="relative">
                    <img
                      src={notification.user.avatar}
                      alt={notification.user.name}
                      className="w-12 h-12 rounded-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/48x48/1a1a2e/eaeaea?text=U';
                      }}
                    />
                    <div className="absolute -bottom-1 -right-1 p-1 bg-gradient-to-r from-[#5E6AD2] to-[#00D4FF] rounded-full">
                      <Icon name={getIcon(notification.type)} className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-white text-sm">
                          <Link to={`/profile/${notification.user.username}`} className="font-semibold hover:text-[#00D4FF] transition-colors duration-300">
                            {notification.user.name}
                          </Link>
                          {' '}{notification.action}
                          {notification.content && (
                            <span className="text-white/60"> "{notification.content}"</span>
                          )}
                        </p>
                        {notification.followsYou && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-[#00D4FF]/20 text-[#00D4FF] text-xs rounded-full">
                            Follows you
                          </span>
                        )}
                      </div>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-[#00D4FF] rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                    <p className="text-white/40 text-xs mt-1">{notification.timestamp}</p>
                  </div>

                  {notification.videoId && (
                    <Link
                      to={`/video/${notification.videoId}`}
                      className="flex-shrink-0 w-16 h-16 bg-white/10 border border-white/20 rounded-lg overflow-hidden hover:border-[#5E6AD2] transition-all duration-300"
                    >
                      <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=64&h=64&fit=crop&auto=format"
                        alt="Video thumbnail"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/64x64/1a1a2e/eaeaea?text=V';
                        }}
                      />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-xl border-t border-white/10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            {['Home', 'Search', 'Upload', 'Notifications', 'Profile'].map((item, index) => {
              const icons = ['Home', 'Search', 'PlusCircle', 'Bell', 'User'];
              const isActive = item === 'Notifications';
              return (
                <Link
                  key={item}
                  to={index === 0 ? '/' : `/${item.toLowerCase()}`}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-300 relative ${
                    isActive ? 'text-[#00D4FF]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Icon name={icons[index]} className="w-6 h-6" />
                  <span className="text-xs">{item}</span>
                  {item === 'Notifications' && unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#00D4FF] text-black text-xs font-bold rounded-full flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </footer>
    </>
  );
}