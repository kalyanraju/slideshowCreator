'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { 
  Music, 
  Play, 
  Pause, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Upload, 
  X, 
  RefreshCw 
} from 'lucide-react';
import type { AudioTrack, AudioSettings } from '@/lib/slideshow/types';
import { FREE_AUDIO_TRACKS, AUDIO_CATEGORIES, formatDuration } from '@/lib/slideshow/audio';

interface AudioPanelProps {
  audioSettings: AudioSettings;
  onUpdateSettings: (settings: Partial<AudioSettings>) => void;
  onSelectTrack: (track: AudioTrack | null) => void;
}

export function AudioPanel({
  audioSettings,
  onUpdateSettings,
  onSelectTrack,
}: AudioPanelProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPlayTime, setCurrentPlayTime] = useState(0);
  const [activeCategory, setActiveCategory] = useState<AudioTrack['category']>('upbeat');

  // Handle audio play/pause
  useEffect(() => {
    if (audioRef.current && audioSettings.track) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, audioSettings.track]);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = audioSettings.volume;
    }
  }, [audioSettings.volume]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check if it's an audio file
    if (!file.type.startsWith('audio/')) {
      alert('Please upload an audio file');
      return;
    }

    // Create object URL for the file
    const url = URL.createObjectURL(file);
    
    const customTrack: AudioTrack = {
      id: `custom-${Date.now()}`,
      name: file.name.replace(/\.[^/.]+$/, ''),
      duration: 0, // Will be updated when loaded
      url: url,
      category: 'upbeat',
      isPremium: false,
    };

    // Get duration
    const audio = new Audio(url);
    audio.onloadedmetadata = () => {
      customTrack.duration = Math.floor(audio.duration);
      onSelectTrack(customTrack);
    };

    onSelectTrack(customTrack);
  };

  const handleTrackSelect = (track: AudioTrack) => {
    onSelectTrack(track);
    setIsPlaying(false);
  };

  const handleRemoveTrack = () => {
    setIsPlaying(false);
    onSelectTrack(null);
  };

  const tracksByCategory = FREE_AUDIO_TRACKS.filter(t => t.category === activeCategory);

  return (
    <div className="space-y-4">
      {/* Current Track */}
      {audioSettings.track ? (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Music className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{audioSettings.track.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDuration(audioSettings.track.duration)} • {audioSettings.track.category}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleRemoveTrack}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <div className="text-center">
              <Music className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground mb-2">No audio selected</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Audio
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Audio Settings */}
      <Card>
        <CardContent className="p-4 space-y-4">
          {/* Enable/Disable */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {audioSettings.enabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <Label className="mb-0">Audio Enabled</Label>
            </div>
            <Switch
              checked={audioSettings.enabled}
              onCheckedChange={(checked) => onUpdateSettings({ enabled: checked })}
              disabled={!audioSettings.track}
            />
          </div>

          {/* Volume */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Volume</Label>
              <span className="text-xs text-muted-foreground">{Math.round(audioSettings.volume * 100)}%</span>
            </div>
            <Slider
              value={[audioSettings.volume]}
              onValueChange={([value]) => onUpdateSettings({ volume: value })}
              min={0}
              max={1}
              step={0.01}
              disabled={!audioSettings.track}
            />
          </div>

          {/* Loop */}
          <div className="flex items-center justify-between">
            <Label className="mb-0">Loop Audio</Label>
            <Switch
              checked={audioSettings.loop}
              onCheckedChange={(checked) => onUpdateSettings({ loop: checked })}
              disabled={!audioSettings.track}
            />
          </div>

          {/* Fade Effects */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <Label className="mb-0 text-sm">Fade In</Label>
              <Switch
                checked={audioSettings.fadeIn}
                onCheckedChange={(checked) => onUpdateSettings({ fadeIn: checked })}
                disabled={!audioSettings.track}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label className="mb-0 text-sm">Fade Out</Label>
              <Switch
                checked={audioSettings.fadeOut}
                onCheckedChange={(checked) => onUpdateSettings({ fadeOut: checked })}
                disabled={!audioSettings.track}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Free Music Library */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Music className="w-4 h-4" />
            Free Music Library
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as AudioTrack['category'])}>
            <div className="px-4 pt-2 border-b">
              <TabsList className="h-auto flex-wrap gap-1">
                {AUDIO_CATEGORIES.map((cat) => (
                  <TabsTrigger 
                    key={cat.id} 
                    value={cat.id}
                    className="text-xs px-2 py-1"
                  >
                    {cat.icon} {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <ScrollArea className="h-[200px]">
              <div className="p-2">
                {tracksByCategory.map((track) => (
                  <div
                    key={track.id}
                    className={cn(
                      'flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors',
                      audioSettings.track?.id === track.id
                        ? 'bg-primary/10'
                        : 'hover:bg-muted'
                    )}
                    onClick={() => handleTrackSelect(track)}
                  >
                    <div className="w-8 h-8 rounded bg-muted flex items-center justify-center shrink-0">
                      <Music className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{track.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDuration(track.duration)}
                      </p>
                    </div>
                    {audioSettings.track?.id === track.id && (
                      <Badge variant="default" className="text-xs">Selected</Badge>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Tabs>
        </CardContent>
      </Card>

      {/* Hidden Audio Element */}
      {audioSettings.track && (
        <audio
          ref={audioRef}
          src={audioSettings.track.url}
          loop={audioSettings.loop}
          onEnded={() => !audioSettings.loop && setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentPlayTime(e.currentTarget.currentTime)}
        />
      )}
    </div>
  );
}
