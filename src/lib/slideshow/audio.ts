import type { AudioTrack } from './types';

// Free background music tracks (using placeholder URLs - in production these would be real audio files)
export const FREE_AUDIO_TRACKS: AudioTrack[] = [
  // Upbeat
  {
    id: 'upbeat-1',
    name: 'Happy Days',
    artist: 'Free Music Archive',
    duration: 180,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    category: 'upbeat',
    isPremium: false,
  },
  {
    id: 'upbeat-2',
    name: 'Sunny Vibes',
    artist: 'Free Music Archive',
    duration: 165,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    category: 'upbeat',
    isPremium: false,
  },
  {
    id: 'upbeat-3',
    name: 'Energy Boost',
    artist: 'Free Music Archive',
    duration: 200,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    category: 'upbeat',
    isPremium: false,
  },
  {
    id: 'upbeat-4',
    name: 'Feel Good',
    artist: 'Free Music Archive',
    duration: 175,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    category: 'upbeat',
    isPremium: false,
  },
  
  // Calm
  {
    id: 'calm-1',
    name: 'Peaceful Morning',
    artist: 'Free Music Archive',
    duration: 240,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    category: 'calm',
    isPremium: false,
  },
  {
    id: 'calm-2',
    name: 'Serenity',
    artist: 'Free Music Archive',
    duration: 220,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    category: 'calm',
    isPremium: false,
  },
  {
    id: 'calm-3',
    name: 'Gentle Waves',
    artist: 'Free Music Archive',
    duration: 195,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    category: 'calm',
    isPremium: false,
  },
  {
    id: 'calm-4',
    name: 'Quiet Reflection',
    artist: 'Free Music Archive',
    duration: 210,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    category: 'calm',
    isPremium: false,
  },
  
  // Cinematic
  {
    id: 'cinematic-1',
    name: 'Epic Journey',
    artist: 'Free Music Archive',
    duration: 300,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    category: 'cinematic',
    isPremium: false,
  },
  {
    id: 'cinematic-2',
    name: 'Dramatic Story',
    artist: 'Free Music Archive',
    duration: 280,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    category: 'cinematic',
    isPremium: false,
  },
  {
    id: 'cinematic-3',
    name: 'Heroic Tale',
    artist: 'Free Music Archive',
    duration: 260,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    category: 'cinematic',
    isPremium: false,
  },
  {
    id: 'cinematic-4',
    name: 'Emotional Score',
    artist: 'Free Music Archive',
    duration: 245,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    category: 'cinematic',
    isPremium: false,
  },
  
  // Acoustic
  {
    id: 'acoustic-1',
    name: 'Acoustic Dreams',
    artist: 'Free Music Archive',
    duration: 190,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    category: 'acoustic',
    isPremium: false,
  },
  {
    id: 'acoustic-2',
    name: 'Guitar Melodies',
    artist: 'Free Music Archive',
    duration: 200,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    category: 'acoustic',
    isPremium: false,
  },
  {
    id: 'acoustic-3',
    name: 'Folk Tales',
    artist: 'Free Music Archive',
    duration: 185,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    category: 'acoustic',
    isPremium: false,
  },
  {
    id: 'acoustic-4',
    name: 'Warm Strings',
    artist: 'Free Music Archive',
    duration: 210,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    category: 'acoustic',
    isPremium: false,
  },
  
  // Electronic
  {
    id: 'electronic-1',
    name: 'Digital Pulse',
    artist: 'Free Music Archive',
    duration: 180,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    category: 'electronic',
    isPremium: false,
  },
  {
    id: 'electronic-2',
    name: 'Synth Wave',
    artist: 'Free Music Archive',
    duration: 195,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    category: 'electronic',
    isPremium: false,
  },
  {
    id: 'electronic-3',
    name: 'Future Bass',
    artist: 'Free Music Archive',
    duration: 170,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    category: 'electronic',
    isPremium: false,
  },
  {
    id: 'electronic-4',
    name: 'Ambient Tech',
    artist: 'Free Music Archive',
    duration: 225,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    category: 'electronic',
    isPremium: false,
  },
  
  // Corporate
  {
    id: 'corporate-1',
    name: 'Business Success',
    artist: 'Free Music Archive',
    duration: 160,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    category: 'corporate',
    isPremium: false,
  },
  {
    id: 'corporate-2',
    name: 'Innovation',
    artist: 'Free Music Archive',
    duration: 175,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    category: 'corporate',
    isPremium: false,
  },
  {
    id: 'corporate-3',
    name: 'Motivation',
    artist: 'Free Music Archive',
    duration: 180,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    category: 'corporate',
    isPremium: false,
  },
  {
    id: 'corporate-4',
    name: 'Team Spirit',
    artist: 'Free Music Archive',
    duration: 165,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    category: 'corporate',
    isPremium: false,
  },
];

// Get tracks by category
export const getTracksByCategory = (category: AudioTrack['category']): AudioTrack[] => {
  return FREE_AUDIO_TRACKS.filter(track => track.category === category);
};

// Get track by ID
export const getTrackById = (id: string): AudioTrack | undefined => {
  return FREE_AUDIO_TRACKS.find(track => track.id === id);
};

// Audio categories with labels
export const AUDIO_CATEGORIES: { id: AudioTrack['category']; label: string; icon: string }[] = [
  { id: 'upbeat', label: 'Upbeat', icon: '🎵' },
  { id: 'calm', label: 'Calm', icon: '🌊' },
  { id: 'cinematic', label: 'Cinematic', icon: '🎬' },
  { id: 'acoustic', label: 'Acoustic', icon: '🎸' },
  { id: 'electronic', label: 'Electronic', icon: '🎹' },
  { id: 'corporate', label: 'Corporate', icon: '💼' },
];

// Format duration
export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
