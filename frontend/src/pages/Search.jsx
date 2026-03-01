import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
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

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('top');
  const [searchResults, setSearchResults] = useState({ users: [], videos: [] });
  const [trendingTags, setTrendingTags] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const mockUsers = [
    { id: 1, username: 'alex_chen', name: 'Alex Chen', followers: 12500, isVerified: true, avatar: 'photo-1497366216548-37526070297c' },
    { id: 2, username: 'sarah_james', name: 'Sarah James', followers: 8900, isVerified: false, avatar: 'photo-1494790108755-2616b612b5bc' },
    { id: 3, username: 'mike_wilson', name: 'Mike Wilson', followers: 15200, isVerified: true, avatar: 'photo-1507003211169-0a1dd7228f2d' },
    { id: 4, username: 'emma_davis', name: 'Emma Davis', followers: 23400, isVerified: true, avatar: 'photo-1438761681033-6461ffad8d80' },
  ];

  const mockVideos = [
    { id: 1, title: 'Amazing sunset timelapse', views: 45000, likes: 3200, thumbnail: 'photo-1470071459604-3b5ec3a7fe05' },
    { id: 2, title: 'Cooking tutorial - Pasta', views: 12000, likes: 890, thumbnail: 'photo-1546069901-ba9599a7e63c' },
    { id: 3, title: 'Travel vlog - Tokyo', views: 89000, likes: 5600, thumbnail: 'photo-1469854523086-cc02fe5d8800' },
    { id: 4, title: 'Dance challenge #trending', views: 234000, likes: 18900, thumbnail: 'photo-1501386761578-eac6954bee1f' },
  ];

  const mockTrendingTags = [
    { tag: '#dancechallenge', count: 234000 },
    { tag: '#cooking', count: 156000 },
    { tag: '#travel', count: 89000 },
    { tag: '#fitness', count: 67000 },
    { tag: '#comedy', count: 45000 },
    { tag: '#music', count: 34000 },
  ];

  const performSearch = useCallback(async (query) => {
    if (!query.trim()) {
      setSearchResults({ users: [], videos: [] });
      return;
    }

    setIsLoading(true);

    try {
      // TODO: connect API endpoint using src/config/api.js
      // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.SEARCH}?q=${encodeURIComponent(query)}`);
      // const data = await response.json();
      
      // Mock search results
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const filteredUsers = mockUsers.filter(user => 
        user.username.toLowerCase().includes(query.toLowerCase()) ||
        user.name.toLowerCase().includes(query.toLowerCase())
      );
      
      const filteredVideos = mockVideos.filter(video =>
        video.title.toLowerCase().includes(query.toLowerCase())
      );

      setSearchResults({
        users: filteredUsers,
        videos: filteredVideos
      });

      // Add to search history
      if (!searchHistory.includes(query)) {
        setSearchHistory(prev => [query, ...prev.slice(0, 4)]);
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [searchHistory]);

  useEffect(() => {
    setTrendingTags(mockTrendingTags);
    setSearchHistory(['react tutorials', 'web development', 'design trends']);
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      performSearch(searchQuery);
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery, performSearch]);

  const handleTagClick = (tag) => {
    setSearchQuery(tag);
  };

  const handleFollow = (userId) => {
    console.log('Following user:', userId);
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search users, videos, hashtags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                {isLoading ? (
                  <Icon name="Loader2" className="w-5 h-5 text-gray-400 animate-spin" />
                ) : (
                  <Icon name="Search" className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </div>
          </div>

          {/* Trending Tags */}
          {!searchQuery && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-white mb-4">Trending Now</h2>
              <div className="flex flex-wrap gap-3">
                {trendingTags.map((tag) => (
                  <button
                    key={tag.tag}
                    onClick={() => handleTagClick(tag.tag)}
                    className="px-4 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300 active:scale-95"
                  >
                    {tag.tag}
                    <span className="ml-2 text-xs text-gray-300">{tag.count.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search History */}
          {!searchQuery && searchHistory.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">Recent Searches</h2>
                <button
                  onClick={clearSearchHistory}
                  className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {searchHistory.map((query, index) => (
                  <button
                    key={index}
                    onClick={() => setSearchQuery(query)}
                    className="px-4 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300 active:scale-95 flex items-center gap-2"
                  >
                    <Icon name="History" className="w-4 h-4" />
                    {query}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results */}
          {searchQuery && (
            <div>
              {/* Tab Navigation */}
              <div className="flex space-x-1 mb-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-1">
                {['top', 'users', 'videos'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                      activeTab === tab
                        ? 'bg-purple-500 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {/* Results Content */}
              <div className="space-y-6">
                {activeTab === 'top' && (
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Users</h3>
                    <div className="grid gap-4 mb-8">
                      {searchResults.users.slice(0, 3).map((user) => (
                        <div key={user.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <img
                                src={`https://images.unsplash.com/${user.avatar}?w=50&h=50&fit=crop&auto=format`}
                                alt={user.name}
                                className="w-12 h-12 rounded-full object-cover"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = 'https://placehold.co/50x50/1a1a2e/eaeaea?text=User';
                                }}
                              />
                              <div>
                                <div className="flex items-center gap-1">
                                  <p className="text-white font-medium">@{user.username}</p>
                                  {user.isVerified && <Icon name="CheckCircle" className="w-4 h-4 text-blue-400" />}
                                </div>
                                <p className="text-gray-300 text-sm">{user.name}</p>
                                <p className="text-gray-400 text-xs">{user.followers.toLocaleString()} followers</p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleFollow(user.id)}
                              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-300 active:scale-95"
                            >
                              Follow
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-4">Videos</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {searchResults.videos.slice(0, 6).map((video) => (
                        <div key={video.id} className="group cursor-pointer">
                          <div className="relative aspect-square bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300">
                            <img
                              src={`https://images.unsplash.com/${video.thumbnail}?w=300&h=300&fit=crop&auto=format`}
                              alt={video.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/300x300/1a1a2e/eaeaea?text=Video';
                              }}
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <Icon name="Play" className="w-8 h-8 text-white" />
                            </div>
                            <div className="absolute bottom-2 left-2 text-white text-xs">
                              <div className="flex items-center gap-1">
                                <Icon name="Eye" className="w-3 h-3" />
                                {video.views.toLocaleString()}
                              </div>
                            </div>
                          </div>
                          <p className="text-white text-sm mt-2 line-clamp-2">{video.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'users' && (
                  <div className="grid gap-4">
                    {searchResults.users.map((user) => (
                      <div key={user.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img
                              src={`https://images.unsplash.com/${user.avatar}?w=50&h=50&fit=crop&auto=format`}
                              alt={user.name}
                              className="w-12 h-12 rounded-full object-cover"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/50x50/1a1a2e/eaeaea?text=User';
                              }}
                            />
                            <div>
                              <div className="flex items-center gap-1">
                                <p className="text-white font-medium">@{user.username}</p>
                                {user.isVerified && <Icon name="CheckCircle" className="w-4 h-4 text-blue-400" />}
                              </div>
                              <p className="text-gray-300 text-sm">{user.name}</p>
                              <p className="text-gray-400 text-xs">{user.followers.toLocaleString()} followers</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleFollow(user.id)}
                            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-300 active:scale-95"
                          >
                            Follow
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'videos' && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {searchResults.videos.map((video) => (
                      <div key={video.id} className="group cursor-pointer">
                        <div className="relative aspect-square bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300">
                          <img
                            src={`https://images.unsplash.com/${video.thumbnail}?w=300&h=300&fit=crop&auto=format`}
                            alt={video.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/300x300/1a1a2e/eaeaea?text=Video';
                            }}
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <Icon name="Play" className="w-8 h-8 text-white" />
                          </div>
                          <div className="absolute bottom-2 left-2 text-white text-xs">
                            <div className="flex items-center gap-1">
                              <Icon name="Eye" className="w-3 h-3" />
                              {video.views.toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <p className="text-white text-sm mt-2 line-clamp-2">{video.title}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Icon name="Heart" className="w-3 h-3" />
                            {video.likes.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Search;