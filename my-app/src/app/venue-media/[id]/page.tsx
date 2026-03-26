"use client"
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ChevronLeft,
  Heart,
  Share2,
  Download,
  Play,
  Pause,
  Maximize2,
  X,
  Image as ImageIcon,
  Video,
  Grid,
  List,
  Check,
  Copy,
  Link as LinkIcon,
  MessageCircle,
  MoreHorizontal,
  Volume2,
  VolumeX,
  Expand,
  Minimize2,
  ArrowLeft
} from 'lucide-react';
import { LuLinkedin,LuInstagram,LuFacebook,  } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  title?: string;
  description?: string;
  duration?: string;
  width?: number;
  height?: number;
}

interface Venue {
  id: string;
  title: string;
  location: string;
  images: string[];
  videos?: MediaItem[];
}

// Mock venue data
const getVenueData = (id: string): Venue => {
  return {
    id: id,
    title: 'Daylight studio with Gym and infinity wall',
    location: 'SoHo, New York',
    images: [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    ],
    videos: [
      {
        id: 'video-1',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400',
        title: 'Studio Walkthrough Tour',
        description: 'A complete walkthrough of the daylight studio space',
        duration: '0:30'
      },
      {
        id: 'video-2',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400',
        title: 'Photoshoot Setup',
        description: 'See how photographers use the infinity wall',
        duration: '0:45'
      },
      {
        id: 'video-3',
        type: 'video',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
        title: 'Gym Equipment Overview',
        description: 'Take a look at the professional gym equipment',
        duration: '0:38'
      }
    ]
  };
};

export default function MediaGalleryPage() {
  const params = useParams();
  const router = useRouter();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'videos' | 'photos'>('all');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    // const venueId = params.id as string;
    const venueId = "1";
    const venueData = getVenueData(venueId);
    setVenue(venueData);
  }, []);

  if (!venue) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[#c2773b] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-[#5c3a1e]">Loading gallery...</p>
        </div>
      </div>
    );
  }

  // Prepare media items
  const allMedia: MediaItem[] = [
    ...(venue.videos || []),
    ...venue.images.map((img, idx) => ({
      id: `img-${idx}`,
      type: 'image' as const,
      url: img,
      title: `Photo ${idx + 1}`,
      description: `Beautiful shot of ${venue.title}`
    }))
  ];

  const videos = venue.videos || [];
  const photos = venue.images.map((img, idx) => ({
    id: `img-${idx}`,
    type: 'image' as const,
    url: img,
    title: `Photo ${idx + 1}`,
    description: `Beautiful shot of ${venue.title}`
  }));

  const getDisplayMedia = () => {
    switch (activeTab) {
      case 'videos':
        return videos;
      case 'photos':
        return photos;
      default:
        return allMedia;
    }
  };

  const displayMedia = getDisplayMedia();

  const handleMediaClick = (media: MediaItem) => {
    setSelectedMedia(media);
    setIsPlaying(false);
    setIsMuted(false);
  };

  const closeModal = () => {
    setSelectedMedia(null);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: venue.title,
          text: 'Check out this amazing venue!',
          url: url
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      setShowShareMenu(true);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = (media: MediaItem) => {
    if (media.type === 'image') {
      const link = document.createElement('a');
      link.href = media.url;
      link.download = `${venue.title}-${media.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const formatDuration = (duration?: string) => {
    if (!duration) return '';
    return duration;
  };

  return (
    <div className="min-h-screen bg-[#fdf8f4] mt-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ede5da]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-[#5c3a1e] hover:text-[#c2773b] transition-colors"
            >
              <ChevronLeft size={20} />
              <span className="hidden sm:inline">Back to venue</span>
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#f5ede3] transition-colors"
              >
                <Heart
                  size={20}
                  className={isSaved ? 'fill-[#c2773b] text-[#c2773b]' : 'text-[#5c3a1e]'}
                />
                <span className="text-sm hidden sm:inline">Save</span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#f5ede3] transition-colors"
              >
                <Share2 size={20} className="text-[#5c3a1e]" />
                <span className="text-sm hidden sm:inline">Share</span>
              </button>
              <button
                onClick={() => selectedMedia && handleDownload(selectedMedia)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-colors ${
                  selectedMedia ? 'hover:bg-[#f5ede3]' : 'opacity-50 cursor-not-allowed'
                }`}
                disabled={!selectedMedia}
              >
                <Download size={20} className="text-[#5c3a1e]" />
                <span className="text-sm hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Title Section */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2c1a0e]">{venue.title}</h1>
        <p className="text-[#7a5c40] mt-1">{venue.location}</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#ede5da]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('all')}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === 'all'
                  ? 'text-[#c2773b]'
                  : 'text-[#7a5c40] hover:text-[#2c1a0e]'
              }`}
            >
              All media
              {activeTab === 'all' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c2773b]" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === 'videos'
                  ? 'text-[#c2773b]'
                  : 'text-[#7a5c40] hover:text-[#2c1a0e]'
              }`}
            >
              Videos ({videos.length})
              {activeTab === 'videos' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c2773b]" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('photos')}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === 'photos'
                  ? 'text-[#c2773b]'
                  : 'text-[#7a5c40] hover:text-[#2c1a0e]'
              }`}
            >
              Photos ({photos.length})
              {activeTab === 'photos' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c2773b]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Media Grid */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {displayMedia.map((media, index) => (
            <div
              key={media.id}
              onClick={() => handleMediaClick(media)}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-[#f5ede3]"
            >
              {media.type === 'video' ? (
                <>
                  <img
                    src={media.thumbnail || media.url}
                    alt={media.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                      <Play size={24} className="text-[#2c1a0e] ml-1" />
                    </div>
                  </div>
                  {media.duration && (
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded-md text-white text-xs">
                      {media.duration}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <img
                    src={media.url}
                    alt={media.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </>
              )}
            </div>
          ))}
        </div>

        {displayMedia.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-4 bg-[#f5ede3] rounded-full flex items-center justify-center">
              {activeTab === 'videos' ? (
                <Video size={32} className="text-[#c2773b]" />
              ) : (
                <ImageIcon size={32} className="text-[#c2773b]" />
              )}
            </div>
            <h3 className="text-xl font-semibold text-[#2c1a0e] mb-2">
              No {activeTab === 'videos' ? 'videos' : 'photos'} yet
            </h3>
            <p className="text-[#7a5c40]">
              Check back later for more media
            </p>
          </div>
        )}
      </div>

      {/* Media Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 z-50 bg-black/95">
          {/* Modal Header */}
          <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-4">
            <div className="flex items-center justify-between">
              <div className="text-white">
                <h2 className="text-lg font-semibold">{selectedMedia.title || venue.title}</h2>
                {selectedMedia.description && (
                  <p className="text-sm text-white/60">{selectedMedia.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(selectedMedia)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                >
                  <Download size={20} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                >
                  <Share2 size={20} />
                </button>
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                >
                  <Heart
                    size={20}
                    className={isSaved ? 'fill-white' : ''}
                  />
                </button>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
          </div>

          {/* Media Content */}
          <div
            ref={containerRef}
            className="h-full flex items-center justify-center p-4"
          >
            {selectedMedia.type === 'video' ? (
              <div className="relative max-w-7xl w-full">
                <video
                  ref={videoRef}
                  src={selectedMedia.url}
                  poster={selectedMedia.thumbnail}
                  className="w-full max-h-[80vh] object-contain rounded-lg"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  controls={false}
                />
                {/* Video Controls */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                  <button
                    onClick={togglePlay}
                    className="p-3 rounded-full bg-black/50 hover:bg-black/70 transition-colors text-white"
                  >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="p-3 rounded-full bg-black/50 hover:bg-black/70 transition-colors text-white"
                  >
                    {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                  </button>
                  <button
                    onClick={toggleFullscreen}
                    className="p-3 rounded-full bg-black/50 hover:bg-black/70 transition-colors text-white"
                  >
                    {isFullscreen ? <Minimize2 size={24} /> : <Maximize2 size={24} />}
                  </button>
                </div>
                {selectedMedia.duration && (
                  <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 rounded-full text-white text-sm">
                    {selectedMedia.duration}
                  </div>
                )}
              </div>
            ) : (
              <img
                src={selectedMedia.url}
                alt={selectedMedia.title}
                className="max-w-full max-h-[90vh] object-contain"
              />
            )}
          </div>

          {/* Thumbnail Navigation */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
            <div className="flex gap-2 overflow-x-auto justify-center">
              {displayMedia.slice(0, 10).map((media, idx) => (
                <button
                  key={media.id}
                  onClick={() => {
                    setSelectedMedia(media);
                    setIsPlaying(false);
                    if (videoRef.current) {
                      videoRef.current.pause();
                    }
                  }}
                  className={`relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden transition-all ${
                    selectedMedia.id === media.id
                      ? 'ring-2 ring-[#c2773b] scale-105'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={media.type === 'video' ? media.thumbnail : media.url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  {media.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <Play size={12} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Menu Modal */}
      {showShareMenu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowShareMenu(false)} />
          <div className="relative bg-white rounded-2xl max-w-sm w-full p-6">
            <h3 className="text-xl font-semibold text-[#2c1a0e] mb-4">Share this venue</h3>
            <div className="flex gap-4 justify-center mb-6">
              <button className="flex flex-col items-center gap-2 p-3 rounded-full bg-[#1877f2] text-white hover:opacity-90">
                <LuFacebook size={24} />
                <span className="text-xs">Facebook</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-3 rounded-full bg-[#1da1f2] text-white hover:opacity-90">
                <FaXTwitter size={24} />
                <span className="text-xs">Twitter</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-3 rounded-full bg-[#e4405f] text-white hover:opacity-90">
                <LuInstagram size={24} />
                <span className="text-xs">Instagram</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-3 rounded-full bg-[#25d366] text-white hover:opacity-90">
                <MessageCircle size={24} />
                <span className="text-xs">WhatsApp</span>
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={window.location.href}
                readOnly
                className="flex-1 px-3 py-2 border border-[#ede5da] rounded-lg text-sm text-[#2c1a0e] bg-[#f5ede3]"
              />
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-[#c2773b] text-white rounded-lg hover:bg-[#a85e28] transition-colors flex items-center gap-2"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <button
              onClick={() => setShowShareMenu(false)}
              className="mt-4 w-full py-2 border border-[#ede5da] rounded-lg text-[#5c3a1e] hover:bg-[#f5ede3] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}