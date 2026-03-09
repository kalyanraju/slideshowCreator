'use client';

import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Music,
  Volume2,
  VolumeX,
  Upload,
  Scissors,
  Play,
  Pause,
  SkipBack,
  RotateCcw,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AudioSettings, AudioTrack } from '@/lib/slideshow/types';

interface AudioTrackPanelProps {
  audioSettings: AudioSettings;
  totalDuration: number;
  onUpdateSettings: (settings: Partial<AudioSettings>) => void;
  onSelectTrack: (track: AudioTrack | null) => void;
}

// Free music tracks (using placeholder URLs - in production, use actual hosted files)
const FREE_MUSIC_TRACKS: AudioTrack[] = [
  {
    id: 'upbeat-1',
    name: 'Happy Days',
    artist: 'Free Music',
    duration: 120,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    category: 'upbeat',
    isPremium: false,
  },
  {
    id: 'calm-1',
    name: 'Peaceful Morning',
    artist: 'Free Music',
    duration: 180,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    category: 'calm',
    isPremium: false,
  },
  {
    id: 'cinematic-1',
    name: 'Epic Journey',
    artist: 'Free Music',
    duration: 150,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    category: 'cinematic',
    isPremium: false,
  },
  {
    id: 'acoustic-1',
    name: 'Acoustic Vibes',
    artist: 'Free Music',
    duration: 200,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    category: 'acoustic',
    isPremium: false,
  },
  {
    id: 'electronic-1',
    name: 'Digital Dreams',
    artist: 'Free Music',
    duration: 180,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    category: 'electronic',
    isPremium: false,
  },
  {
    id: 'corporate-1',
    name: 'Business Success',
    artist: 'Free Music',
    duration: 120,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    category: 'corporate',
    isPremium: false,
  },
];

export function AudioTrackPanel({
  audioSettings,
  totalDuration,
  onUpdateSettings,
  onSelectTrack,
}: AudioTrackPanelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showMusicLibrary, setShowMusicLibrary] = useState(false);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(100);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const prevTrackIdRef = useRef<string | null>(null);

  // Generate fake waveform visualization using useMemo
  const waveformData = useMemo(() => {
    if (!audioSettings.track) return [];
    
    // Generate random waveform bars for visualization
    const bars = 100;
    const data: number[] = [];
    // Use track id as seed for consistent waveform per track
    const seed = audioSettings.track.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    for (let i = 0; i < bars; i++) {
      // Create a more natural waveform pattern with pseudo-random based on seed
      const base = Math.sin((i + seed) * 0.1) * 0.3 + 0.5;
      const noise = Math.abs(Math.sin((i * seed + 1) * 0.5)) * 0.4;
      data.push(Math.min(1, base + noise));
    }
    return data;
  }, [audioSettings.track]);

  // Draw waveform
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || waveformData.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const barWidth = width / waveformData.length;
    const barGap = 2;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw waveform bars
    waveformData.forEach((value, index) => {
      const x = index * barWidth;
      const barHeight = value * (height - 4);
      const y = (height - barHeight) / 2;

      // Determine if this bar is within the trim region
      const position = (index / waveformData.length) * 100;
      const isInTrim = position >= trimStart && position <= trimEnd;

      // Color based on trim
      if (isInTrim) {
        ctx.fillStyle = 'rgba(139, 92, 246, 0.8)'; // primary color
      } else {
        ctx.fillStyle = 'rgba(139, 92, 246, 0.3)'; // muted
      }

      ctx.fillRect(x + barGap / 2, y, barWidth - barGap, barHeight);
    });

    // Draw trim markers
    const trimStartX = (trimStart / 100) * width;
    const trimEndX = (trimEnd / 100) * width;

    ctx.strokeStyle = 'rgba(239, 68, 68, 0.8)';
    ctx.lineWidth = 2;

    // Start marker
    ctx.beginPath();
    ctx.moveTo(trimStartX, 0);
    ctx.lineTo(trimStartX, height);
    ctx.stroke();

    // End marker
    ctx.beginPath();
    ctx.moveTo(trimEndX, 0);
    ctx.lineTo(trimEndX, height);
    ctx.stroke();

    // Playhead
    if (audioSettings.track) {
      const playheadX = (currentTime / (audioSettings.track.duration || totalDuration)) * width;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(playheadX, 0);
      ctx.lineTo(playheadX, height);
      ctx.stroke();
    }
  }, [waveformData, trimStart, trimEnd, currentTime, audioSettings.track, totalDuration]);

  // Audio playback
  useEffect(() => {
    if (audioSettings.track?.url) {
      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      audioRef.current.src = audioSettings.track.url;
      audioRef.current.volume = audioSettings.volume;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioSettings.track?.url, audioSettings.volume]);

  // Update time during playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('audio/')) return;

    const url = URL.createObjectURL(file);
    const track: AudioTrack = {
      id: `custom-${Date.now()}`,
      name: file.name.replace(/\.[^/.]+$/, ''),
      duration: 0, // Will be updated when loaded
      url,
      category: 'acoustic',
      isPremium: false,
    };

    // Get duration
    const tempAudio = new Audio(url);
    tempAudio.onloadedmetadata = () => {
      track.duration = tempAudio.duration;
      onSelectTrack(track);
    };

    event.target.value = '';
  }, [onSelectTrack]);

  const handleWaveformClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !audioRef.current) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * (audioSettings.track?.duration || totalDuration);

    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }, [audioSettings.track?.duration, totalDuration]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Music className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Audio Track</span>
        </div>
        <div className="flex items-center gap-2">
          {audioSettings.track && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={togglePlay}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => {
                  if (audioRef.current) {
                    audioRef.current.currentTime = 0;
                    setCurrentTime(0);
                  }
                }}
              >
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => onSelectTrack(null)}
              >
                <X className="w-4 h-4" />
              </Button>
            </>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-4 h-4 mr-1" />
            Upload
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowMusicLibrary(true)}
          >
            <Music className="w-4 h-4 mr-1" />
            Library
          </Button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {audioSettings.track ? (
        <div className="space-y-2">
          {/* Track info */}
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium truncate max-w-[200px]">{audioSettings.track.name}</span>
            <span className="text-muted-foreground">
              {Math.floor(currentTime)}s / {Math.floor(audioSettings.track.duration)}s
            </span>
          </div>

          {/* Waveform */}
          <Card className="p-2">
            <canvas
              ref={canvasRef}
              className="w-full h-16 cursor-pointer rounded"
              onClick={handleWaveformClick}
            />
          </Card>

          {/* Trim controls */}
          <div className="flex items-center gap-4">
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Trim: {trimStart}%</span>
                <span>{trimEnd}%</span>
              </div>
              <div className="flex gap-2">
                <Slider
                  value={[trimStart]}
                  onValueChange={([value]) => setTrimStart(Math.min(value, trimEnd - 5))}
                  max={95}
                  step={1}
                  className="flex-1"
                />
                <Slider
                  value={[trimEnd]}
                  onValueChange={([value]) => setTrimEnd(Math.max(value, trimStart + 5))}
                  max={100}
                  step={1}
                  className="flex-1"
                />
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0"
              onClick={() => {
                setTrimStart(0);
                setTrimEnd(100);
              }}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>

          {/* Volume control */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => onUpdateSettings({ volume: audioSettings.volume === 0 ? 0.7 : 0 })}
            >
              {audioSettings.volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </Button>
            <Slider
              value={[audioSettings.volume * 100]}
              onValueChange={([value]) => onUpdateSettings({ volume: value / 100 })}
              max={100}
              step={1}
              className="flex-1"
            />
            <span className="text-xs text-muted-foreground min-w-[40px]">
              {Math.round(audioSettings.volume * 100)}%
            </span>
          </div>

          {/* Audio options */}
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={audioSettings.loop}
                onChange={(e) => onUpdateSettings({ loop: e.target.checked })}
                className="rounded"
              />
              Loop
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={audioSettings.fadeIn}
                onChange={(e) => onUpdateSettings({ fadeIn: e.target.checked })}
                className="rounded"
              />
              Fade In
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={audioSettings.fadeOut}
                onChange={(e) => onUpdateSettings({ fadeOut: e.target.checked })}
                className="rounded"
              />
              Fade Out
            </label>
          </div>
        </div>
      ) : (
        <Card className="p-8 text-center text-muted-foreground">
          <Music className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No audio track</p>
          <p className="text-xs">Upload your own or choose from our library</p>
        </Card>
      )}

      {/* Music Library Dialog */}
      <Dialog open={showMusicLibrary} onOpenChange={setShowMusicLibrary}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Free Music Library</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {FREE_MUSIC_TRACKS.map((track) => (
              <Card
                key={track.id}
                className={cn(
                  'p-3 cursor-pointer transition-all hover:bg-muted/50',
                  audioSettings.track?.id === track.id && 'ring-2 ring-primary'
                )}
                onClick={() => {
                  onSelectTrack(track);
                  setShowMusicLibrary(false);
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{track.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {track.artist} • {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}
                    </p>
                  </div>
                  <span className="text-xs bg-muted px-2 py-1 rounded capitalize">
                    {track.category}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
