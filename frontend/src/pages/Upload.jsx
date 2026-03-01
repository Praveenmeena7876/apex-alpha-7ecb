import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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

const Upload = () => {
  const navigate = useNavigate();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState('');
  const [duration, setDuration] = useState(0);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState([]);
  const [location, setLocation] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [thumbnail, setThumbnail] = useState('');
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const filters = [
    { id: 'none', name: 'None' },
    { id: 'vintage', name: 'Vintage' },
    { id: 'bright', name: 'Bright' },
    { id: 'dark', name: 'Dark' },
    { id: 'warm', name: 'Warm' },
    { id: 'cool', name: 'Cool' }
  ];

  const suggestedHashtags = ['trending', 'viral', 'fyp', 'foryou', 'comedy', 'dance', 'music', 'cooking', 'travel', 'fashion'];

  const handleVideoSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 100 * 1024 * 1024) { // 100MB limit
        alert('Video size must be less than 100MB');
        return;
      }

      const url = URL.createObjectURL(file);
      setSelectedVideo(file);
      setVideoPreview(url);

      const video = document.createElement('video');
      video.src = url;
      video.onloadedmetadata = () => {
        setDuration(video.duration);
        if (video.duration > 60) {
          alert('Video must be 60 seconds or less');
        }
      };
    }
  };

  const handleCaptionChange = (e) => {
    const value = e.target.value;
    setCaption(value);
    
    // Extract hashtags
    const hashtagMatches = value.match(/#\w+/g);
    if (hashtagMatches) {
      setHashtags(hashtagMatches.map(tag => tag.slice(1)));
    } else {
      setHashtags([]);
    }
  };

  const handleHashtagClick = (tag) => {
    if (!hashtags.includes(tag)) {
      setCaption(prev => prev + (prev.endsWith(' ') ? '' : ' ') + `#${tag} `);
      setHashtags(prev => [...prev, tag]);
    }
  };

  const handleUpload = async () => {
    if (!selectedVideo) {
      alert('Please select a video first');
      return;
    }

    if (!caption.trim()) {
      alert('Please add a caption');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // TODO: connect API endpoint using src/config/api.js
      // const formData = new FormData();
      // formData.append('video', selectedVideo);
      // formData.append('caption', caption);
      // formData.append('hashtags', JSON.stringify(hashtags));
      // formData.append('location', location);
      // formData.append('privacy', privacy);
      // formData.append('filter', selectedFilter);

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);

      // Mock upload completion
      setTimeout(() => {
        clearInterval(interval);
        setUploadProgress(100);
        setIsUploading(false);
        alert('Video uploaded successfully!');
        navigate('/');
      }, 3000);

    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSaveDraft = () => {
    // Save to local storage as draft
    const draft = {
      video: selectedVideo,
      caption,
      hashtags,
      location,
      privacy,
      filter: selectedFilter,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('videoDraft', JSON.stringify(draft));
    alert('Draft saved successfully!');
  };

  const captureThumbnail = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
      setThumbnail(canvas.toDataURL());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <Header />
      
      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8 text-center">Upload Video</h1>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Video Preview */}
            <div className="space-y-6">
              {/* Video Selector */}
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Select Video</h2>
                <div className="space-y-4">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleVideoSelect}
                    className="hidden"
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300 active:scale-95"
                    >
                      <Icon name="Upload" className="w-8 h-8 text-white mx-auto mb-2" />
                      <p className="text-white text-sm">Upload from device</p>
                    </button>
                    
                    <button className="p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300 active:scale-95">
                      <Icon name="Video" className="w-8 h-8 text-white mx-auto mb-2" />
                      <p className="text-white text-sm">Record new video</p>
                    </button>
                  </div>

                  {selectedVideo && (
                    <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Icon name="CheckCircle" className="w-5 h-5 text-green-400" />
                        <p className="text-green-400 text-sm">Video selected: {selectedVideo.name}</p>
                      </div>
                      <p className="text-gray-300 text-xs mt-1">Duration: {Math.round(duration)}s</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Preview Player */}
              {videoPreview && (
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Preview</h2>
                  <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-4">
                    <video
                      ref={videoRef}
                      src={videoPreview}
                      controls
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={captureThumbnail}
                    className="w-full py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors duration-300 active:scale-95"
                  >
                    Capture Thumbnail
                  </button>
                  {thumbnail && (
                    <div className="mt-4">
                      <p className="text-white text-sm mb-2">Selected Thumbnail:</p>
                      <img src={thumbnail} alt="Thumbnail" className="w-full h-32 object-cover rounded-lg" />
                    </div>
                  )}
                </div>
              )}

              {/* Edit Tools */}
              {selectedVideo && (
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Edit Tools</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Filter</label>
                      <div className="grid grid-cols-3 gap-2">
                        {filters.map((filter) => (
                          <button
                            key={filter.id}
                            onClick={() => setSelectedFilter(filter.id)}
                            className={`p-2 rounded-lg text-sm transition-all duration-300 ${
                              selectedFilter === filter.id
                                ? 'bg-purple-500 text-white'
                                : 'bg-white/10 text-gray-300 hover:bg-white/20'
                            }`}
                          >
                            {filter.name}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Trim Video</label>
                      <div className="bg-white/10 rounded-lg p-4">
                        <div className="flex justify-between text-xs text-gray-300 mb-2">
                          <span>0:00</span>
                          <span>{Math.round(duration)}s</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max={duration}
                          className="w-full accent-purple-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Metadata Form */}
            <div className="space-y-6">
              {/* Metadata Form */}
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Video Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Caption</label>
                    <textarea
                      value={caption}
                      onChange={handleCaptionChange}
                      placeholder="Write a caption..."
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                      rows="3"
                    />
                    <p className="text-gray-400 text-xs mt-1">{caption.length}/500 characters</p>
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Hashtags</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {suggestedHashtags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => handleHashtagClick(tag)}
                          className={`px-3 py-1 rounded-full text-xs transition-all duration-300 ${
                            hashtags.includes(tag)
                              ? 'bg-purple-500 text-white'
                              : 'bg-white/10 text-gray-300 hover:bg-white/20'
                          }`}
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                    {hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {hashtags.map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Location</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Add location"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                      />
                      <Icon name="MapPin" className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Privacy</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setPrivacy('public')}
                        className={`p-3 rounded-lg text-sm transition-all duration-300 ${
                          privacy === 'public'
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-gray-300 hover:bg-white/20'
                        }`}
                      >
                        <Icon name="Globe" className="w-4 h-4 mx-auto mb-1" />
                        Public
                      </button>
                      <button
                        onClick={() => setPrivacy('friends')}
                        className={`p-3 rounded-lg text-sm transition-all duration-300 ${
                          privacy === 'friends'
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-gray-300 hover:bg-white/20'
                        }`}
                      >
                        <Icon name="Users" className="w-4 h-4 mx-auto mb-1" />
                        Friends
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Publish Button */}
              {selectedVideo && (
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Publish</h2>
                  
                  {isUploading && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-300 mb-2">
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveDraft}
                      disabled={isUploading}
                      className="flex-1 py-3 px-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                    >
                      Save Draft
                    </button>
                    <button
                      onClick={handleUpload}
                      disabled={isUploading || !caption.trim()}
                      className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-lg hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                    >
                      {isUploading ? (
                        <div className="flex items-center justify-center">
                          <Icon name="Loader2" className="w-5 h-5 animate-spin mr-2" />
                          Uploading...
                        </div>
                      ) : (
                        'Post Video'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Upload;