import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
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

const Profile = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [videos, setVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOwnProfile] = useState(false); // Mock - would check against current user

  const mockProfile = {
    id: 1,
    username: username || 'johndoe',
    name: 'John Doe',
    avatar: 'photo-1472099645785-5658abf4ff4e',
    bio: 'Content creator 🎥 | Travel enthusiast ✈️ | Coffee lover ☕ | #travel #lifestyle #photography',
    isVerified: true,
    followers: 45600,
    following: 1230,
    totalLikes: 890000,
    videoCount: 142
  };

  const mockVideos = [
    { id: 1, thumbnail: 'photo-1476514525535-07fb3b4ae5f1', views: 45000, likes: 3200 },
    { id: 2, thumbnail: 'photo-1469854523086-cc02fe5d8800', views: 89000, likes: 5600 },
    { id: 3, thumbnail: 'photo-1506905925346-21bda4d32df4', views: 23000, likes: 1800 },
    { id: 4, thumbnail: 'photo-1470071459604-3b5ec3a7fe05', views: 67000, likes: 4200 },
    { id: 5, thumbnail: 'photo-1500382017468-9049fed747ef', views: 34000, likes: 2100 },
    { id: 6, thumbnail: 'photo-1441974231531-c6227db76b6e', views: 56000, likes: 3800 },
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      try {
        // TODO: connect API endpoint using src/config/api.js
        // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.USER_PROFILE}/${username}`);
        // const data = await response.json();
        
        // Mock data
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProfile(mockProfile);
        setVideos(mockVideos);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [username]);

  const handleFollowToggle = async () => {
    try {
      // TODO: connect API endpoint using src/config/api.js
      // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FOLLOW}`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${token}`
      //   },
      //   body: JSON.stringify({ userId: profile.id })
      // });
      
      setIsFollowing(!isFollowing);
    } catch (error) {
      console.error('Error toggling follow:', error);
    }
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" className="w-8 h-8 text-white animate-spin mx-auto mb-4" />
          <p className="text-white">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
        <div className="text-center">
          <Icon name="UserX" className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-white text-xl">User not found</p>
          <Link to="/" className="text-purple-400 hover:text-purple-300 mt-4 inline-block">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 mb-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <img
                src={`https://images.unsplash.com/${profile.avatar}?w=150&h=150&fit=crop&auto=format`}
                alt={profile.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-white/20"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/150x150/1a1a2e/eaeaea?text=User';
                }}
              />
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <h1 className="text-3xl font-bold text-white">@{profile.username}</h1>
                  {profile.isVerified && <Icon name="CheckCircle" className="w-6 h-6 text-blue-400" />}
                </div>
                <p className="text-gray-300 mb-4">{profile.name}</p>
                
                {/* Stats Bar */}
                <div className="flex justify-center md:justify-start gap-8 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{profile.followers.toLocaleString()}</p>
                    <p className="text-gray-400 text-sm">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{profile.following.toLocaleString()}</p>
                    <p className="text-gray-400 text-sm">Following</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{profile.totalLikes.toLocaleString()}</p>
                    <p className="text-gray-400 text-sm">Likes</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  {!isOwnProfile ? (
                    <>
                      <button
                        onClick={handleFollowToggle}
                        className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 active:scale-95 ${
                          isFollowing
                            ? 'bg-gray-600 text-white hover:bg-gray-700'
                            : 'bg-purple-500 text-white hover:bg-purple-600'
                        }`}
                      >
                        {isFollowing ? 'Following' : 'Follow'}
                      </button>
                      <button className="px-6 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300 active:scale-95">
                        Message
                      </button>
                    </>
                  ) : (
                    <button className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-300 active:scale-95">
                      Edit Profile
                    </button>
                  )}
                  <button
                    onClick={handleRefresh}
                    className="px-6 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300 active:scale-95"
                  >
                    <Icon name="RefreshCw" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bio Section */}
            {profile.bio && (
              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-gray-300">
                  {profile.bio.split(' ').map((word, index) => {
                    if (word.startsWith('#')) {
                      return (
                        <Link
                          key={index}
                          to={`/search?q=${encodeURIComponent(word)}`}
                          className="text-purple-400 hover:text-purple-300"
                        >
                          {word}{' '}
                        </Link>
                      );
                    } else if (word.startsWith('@')) {
                      return (
                        <Link
                          key={index}
                          to={`/profile/${word.slice(1)}`}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          {word}{' '}
                        </Link>
                      );
                    }
                    return word + ' ';
                  })}
                </p>
              </div>
            )}
          </div>

          {/* Video Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Videos ({profile.videoCount})</h2>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <Icon name="Grid" className="w-5 h-5 text-white" />
                </button>
                <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <Icon name="List" className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              {videos.map((video) => (
                <div key={video.id} className="group cursor-pointer aspect-square">
                  <div className="relative w-full h-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300">
                    <img
                      src={`https://images.unsplash.com/${video.thumbnail}?w=300&h=300&fit=crop&auto=format`}
                      alt="Video thumbnail"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/300x300/1a1a2e/eaeaea?text=Video';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Icon name="Play" className="w-8 h-8 mx-auto mb-1" />
                        <div className="text-xs">
                          <div className="flex items-center gap-1 justify-center">
                            <Icon name="Eye" className="w-3 h-3" />
                            {video.views.toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1 justify-center mt-1">
                            <Icon name="Heart" className="w-3 h-3" />
                            {video.likes.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;