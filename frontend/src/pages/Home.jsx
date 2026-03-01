import React, { useState, useEffect, useRef, useCallback } from 'react';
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

const VideoPlayer = ({ video, isActive, onLike, onComment, onShare }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(video.likes);
  const [showHeart, setShowHeart] = useState(false);

  const handleDoubleClick = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount(prev => prev + 1);
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 1000);
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    onLike(video.id);
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center" onDoubleClick={handleDoubleClick}>
      <div className="absolute inset-0 bg-black/40 z-10" />
      
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay={isActive}
        loop
        muted
        playsInline
      >
        <source src={video.url} type="video/mp4" />
      </video>

      {showHeart && (
        <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
          <div className="animate-ping">
            <Icon name="Heart" className="w-24 h-24 text-red-500 fill-current" />
          </div>
        </div>
      )}

      {/* Video Info Overlay */}
      <div className="absolute bottom-20 left-6 z-20 max-w-sm">
        <div className="flex items-center gap-3 mb-3">
          <img
            src={`https://images.unsplash.com/${video.user.avatar}?w=40&h=40&fit=crop&auto=format`}
            alt={video.user.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-white"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=User';
            }}
          />
          <div>
            <p className="text-white font-semibold">@{video.user.username}</p>
            <p className="text-gray-200 text-sm">{video.user.name}</p>
          </div>
          <button className="px-3 py-1 bg-white/20 backdrop-blur-xl border border-white/30 rounded-lg text-white text-sm hover:bg-white/30 transition-all duration-300 active:scale-95">
            Follow
          </button>
        </div>
        
        <h3 className="text-white text-lg mb-2">{video.title}</h3>
        <p className="text-gray-200 text-sm mb-2">{video.description}</p>
        <div className="flex flex-wrap gap-2">
          {video.hashtags.map((tag, index) => (
            <span key={index} className="text-purple-300 text-sm">#{tag}</span>
          ))}
        </div>
      </div>

      {/* Interaction Sidebar */}
      <div className="absolute right-6 bottom-32 z-20 flex flex-col gap-4">
        <button
          onClick={handleLike}
          className="flex flex-col items-center gap-1 p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 active:scale-95"
        >
          <Icon name="Heart" className={`w-6 h-6 ${isLiked ? 'text-red-500 fill-current' : 'text-white'}`} />
          <span className="text-white text-xs">{likeCount.toLocaleString()}</span>
        </button>
        
        <button
          onClick={() => onComment(video.id)}
          className="flex flex-col items-center gap-1 p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 active:scale-95"
        >
          <Icon name="MessageCircle" className="w-6 h-6 text-white" />
          <span className="text-white text-xs">{video.comments.toLocaleString()}</span>
        </button>
        
        <button
          onClick={() => onShare(video.id)}
          className="flex flex-col items-center gap-1 p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 active:scale-95"
        >
          <Icon name="Share2" className="w-6 h-6 text-white" />
          <span className="text-white text-xs">Share</span>
        </button>
      </div>
    </div>
  );
};

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef(null);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);

  const mockVideos = [
    {
      id: 1,
      url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      title: 'Amazing sunset timelapse',
      description: 'Watch this beautiful sunset over the mountains',
      hashtags: ['nature', 'sunset', 'timelapse'],
      likes: 45000,
      comments: 1200,
      user: {
        username: 'naturelover',
        name: 'Alex Chen',
        avatar: 'photo-1497366216548-37526070297c'
      }
    },
    {
      id: 2,
      url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      title: 'Cooking pasta like a pro',
      description: 'Learn to make perfect al dente pasta',
      hashtags: ['cooking', 'pasta', 'tutorial'],
      likes: 23000,
      comments: 890,
      user: {
        username: 'chefmaria',
        name: 'Maria Rodriguez',
        avatar: 'photo-1494790108755-2616b612b5bc'
      }
    },
    {
      id: 3,
      url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4',
      title: 'Tokyo street food adventure',
      description: 'Exploring the best street food in Tokyo',
      hashtags: ['travel', 'tokyo', 'food'],
      likes: 89000,
      comments: 3400,
      user: {
        username: 'traveljunkie',
        name: 'Mike Wilson',
        avatar: 'photo-1507003211169-0a1dd7228f2d'
      }
    },
    {
      id: 4,
      url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      title: 'Dance challenge compilation',
      description: 'Best dance moves from this week\'s challenge',
      hashtags: ['dance', 'challenge', 'trending'],
      likes: 156000,
      comments: 5600,
      user: {
        username: 'dancequeen',
        name: 'Emma Davis',
        avatar: 'photo-1438761681033-6461ffad8d80'
      }
    }
  ];

  useEffect(() => {
    const fetchVideos = async () => {
      setIsLoading(true);
      try {
        // TODO: connect API endpoint using src/config/api.js
        // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.VIDEO_FEED}`);
        // const data = await response.json();
        
        // Mock data
        await new Promise(resolve => setTimeout(resolve, 1000));
        setVideos(mockVideos);
      } catch (error) {
        console.error('Error fetching videos:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const handleScroll = useCallback((direction) => {
    if (direction === 'up' && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else if (direction === 'down' && currentIndex < videos.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, videos.length]);

  const handleTouchStart = (e) => {
    touchStartY.current = e.targetTouches[0].clientY;
  };

  const handleTouchMove = (e) => {
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (!touchStartY.current || !touchEndY.current) return;
    
    const deltaY = touchStartY.current - touchEndY.current;
    const minSwipeDistance = 50;
    
    if (Math.abs(deltaY) > minSwipeDistance) {
      if (deltaY > 0) {
        handleScroll('down');
      } else {
        handleScroll('up');
      }
    }
    
    touchStartY.current = 0;
    touchEndY.current = 0;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY > 0) {
      handleScroll('down');
    } else {
      handleScroll('up');
    }
  };

  const handleLike = (videoId) => {
    console.log('Liked video:', videoId);
  };

  const handleComment = (videoId) => {
    console.log('Comment on video:', videoId);
  };

  const handleShare = (videoId) => {
    console.log('Share video:', videoId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Icon name="Loader2" className="w-8 h-8 text-white animate-spin mx-auto mb-4" />
          <p className="text-white">Loading videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black overflow-hidden">
      <Header />
      
      <div
        ref={containerRef}
        className="h-full pt-20"
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {videos.map((video, index) => (
          <div
            key={video.id}
            className={`h-full transition-transform duration-500 ease-in-out ${
              index === currentIndex ? 'translate-y-0' : 
              index < currentIndex ? '-translate-y-full' : 'translate-y-full'
            }`}
            style={{
              transform: `translateY(${(index - currentIndex) * 100}%)`,
              position: index === currentIndex ? 'relative' : 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0
            }}
          >
            <VideoPlayer
              video={video}
              isActive={index === currentIndex}
              onLike={handleLike}
              onComment={handleComment}
              onShare={handleShare}
            />
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-around">
            <Link to="/" className="flex flex-col items-center gap-1 text-white">
              <Icon name="Home" className="w-6 h-6" />
              <span className="text-xs">Home</span>
            </Link>
            <Link to="/discover" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
              <Icon name="Compass" className="w-6 h-6" />
              <span className="text-xs">Discover</span>
            </Link>
            <Link to="/upload" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
              <Icon name="PlusCircle" className="w-6 h-6" />
              <span className="text-xs">Upload</span>
            </Link>
            <Link to="/inbox" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
              <Icon name="MessageCircle" className="w-6 h-6" />
              <span className="text-xs">Inbox</span>
            </Link>
            <Link to="/profile/johndoe" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
              <Icon name="User" className="w-6 h-6" />
              <span className="text-xs">Profile</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;