'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Slide, AspectRatio, KenBurnsType, AudioSettings, OverlayEffect } from '@/lib/slideshow/types';
import { OVERLAY_EFFECTS } from '@/lib/slideshow/types';

interface PreviewProps {
  slides: Slide[];
  isPlaying: boolean;
  currentPreviewIndex: number;
  aspectRatio: AspectRatio;
  audioSettings: AudioSettings;
  onPlay: () => void;
  onPause: () => void;
  onNextSlide: () => void;
  onPreviousSlide: () => void;
  onSetIndex: (index: number) => void;
}

// Ken Burns animation styles - continuous animation
const kenBurnsStyles: Record<KenBurnsType, React.CSSProperties> = {
  none: {},
  zoomIn: { animation: 'kenBurnsZoomInContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomOut: { animation: 'kenBurnsZoomOutContinuous var(--kb-duration, 5s) ease-out forwards' },
  panLeft: { animation: 'kenBurnsPanLeftContinuous var(--kb-duration, 5s) ease-out forwards' },
  panRight: { animation: 'kenBurnsPanRightContinuous var(--kb-duration, 5s) ease-out forwards' },
  panUp: { animation: 'kenBurnsPanUpContinuous var(--kb-duration, 5s) ease-out forwards' },
  panDown: { animation: 'kenBurnsPanDownContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomInPanLeft: { animation: 'kenBurnsZoomInPanLeftContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomInPanRight: { animation: 'kenBurnsZoomInPanRightContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomOutPanLeft: { animation: 'kenBurnsZoomOutPanLeftContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomOutPanRight: { animation: 'kenBurnsZoomOutPanRightContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomInPanUp: { animation: 'kenBurnsZoomInPanUpContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomInPanDown: { animation: 'kenBurnsZoomInPanDownContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomOutPanUp: { animation: 'kenBurnsZoomOutPanUpContinuous var(--kb-duration, 5s) ease-out forwards' },
  zoomOutPanDown: { animation: 'kenBurnsZoomOutPanDownContinuous var(--kb-duration, 5s) ease-out forwards' },
};

// Map transition names to CSS animation classes
const transitionClasses: Record<string, string> = {
  fade: 'animate-fade-preview',
  dissolve: 'animate-dissolve-preview',
  slideLeft: 'animate-slide-left-preview',
  slideRight: 'animate-slide-right-preview',
  slideUp: 'animate-slide-up-preview',
  slideDown: 'animate-slide-down-preview',
  wipeLeft: 'animate-wipe-left-preview',
  wipeRight: 'animate-wipe-right-preview',
  wipeUp: 'animate-wipe-up-preview',
  wipeDown: 'animate-wipe-down-preview',
  zoomIn: 'animate-zoom-in-preview',
  zoomOut: 'animate-zoom-out-preview',
  flipX: 'animate-flip-x-preview',
  flipY: 'animate-flip-y-preview',
  rotate: 'animate-rotate-preview',
  bounce: 'animate-bounce-preview',
  pulse: 'animate-pulse-preview',
  swing: 'animate-swing-preview',
  rubberBand: 'animate-rubber-band-preview',
  jello: 'animate-jello-preview',
  heartBeat: 'animate-heart-beat-preview',
};

// Aspect ratio container styles
const aspectRatioStyles: Record<AspectRatio, React.CSSProperties> = {
  '16:9': { aspectRatio: '16/9', width: '100%', maxHeight: '450px' },
  '9:16': { aspectRatio: '9/16', width: 'auto', height: '400px', maxWidth: '225px' },
  '1:1': { aspectRatio: '1/1', width: 'auto', height: '400px', maxWidth: '400px' },
  '4:3': { aspectRatio: '4/3', width: '100%', maxHeight: '400px' },
};

// Generate overlay effect elements
function OverlayEffectRenderer({ effects }: { effects: OverlayEffect[] }) {
  if (!effects || effects.length === 0) return null;

  return (
    <>
      {effects.map((effect) => {
        const config = OVERLAY_EFFECTS.find(e => e.type === effect.type);
        if (!config) return null;

        return (
          <div
            key={effect.id}
            className={cn(
              'absolute inset-0 pointer-events-none overlay-effect',
              `effect-${effect.type}`
            )}
            style={{
              opacity: effect.opacity,
              '--effect-intensity': effect.intensity,
              '--effect-speed': effect.speed,
            } as React.CSSProperties}
          >
            {/* Render effect based on type */}
            {effect.type === 'snow' && (
              <div className="snow-container" style={{ '--snow-count': Math.floor(effect.intensity / 2) } as React.CSSProperties}>
                {Array.from({ length: Math.floor(effect.intensity / 2) }).map((_, i) => (
                  <div key={i} className="snowflake" style={{
                    left: `${Math.random() * 100}%`,
                    animationDuration: `${3 + Math.random() * 2}s`,
                    animationDelay: `${Math.random() * 2}s`,
                  }} />
                ))}
              </div>
            )}
            {effect.type === 'rain' && (
              <div className="rain-container" style={{ '--rain-count': Math.floor(effect.intensity) } as React.CSSProperties}>
                {Array.from({ length: Math.floor(effect.intensity) }).map((_, i) => (
                  <div key={i} className="raindrop" style={{
                    left: `${Math.random() * 100}%`,
                    animationDuration: `${0.5 + Math.random() * 0.3}s`,
                    animationDelay: `${Math.random() * 0.5}s`,
                  }} />
                ))}
              </div>
            )}
            {effect.type === 'sparkles' && (
              <div className="sparkles-container">
                {Array.from({ length: Math.floor(effect.intensity / 3) }).map((_, i) => (
                  <div key={i} className="sparkle" style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDuration: `${1 + Math.random()}s`,
                    animationDelay: `${Math.random() * 2}s`,
                  }} />
                ))}
              </div>
            )}
            {effect.type === 'confetti' && (
              <div className="confetti-container">
                {Array.from({ length: Math.floor(effect.intensity / 2) }).map((_, i) => (
                  <div key={i} className="confetti" style={{
                    left: `${Math.random() * 100}%`,
                    backgroundColor: ['#ff0', '#f0f', '#0ff', '#f00', '#0f0'][i % 5],
                    animationDuration: `${2 + Math.random() * 2}s`,
                    animationDelay: `${Math.random() * 2}s`,
                  }} />
                ))}
              </div>
            )}
            {effect.type === 'bubbles' && (
              <div className="bubbles-container">
                {Array.from({ length: Math.floor(effect.intensity / 3) }).map((_, i) => (
                  <div key={i} className="bubble" style={{
                    left: `${Math.random() * 100}%`,
                    width: `${10 + Math.random() * 20}px`,
                    height: `${10 + Math.random() * 20}px`,
                    animationDuration: `${3 + Math.random() * 3}s`,
                    animationDelay: `${Math.random() * 3}s`,
                  }} />
                ))}
              </div>
            )}
            {effect.type === 'hearts' && (
              <div className="hearts-container">
                {Array.from({ length: Math.floor(effect.intensity / 4) }).map((_, i) => (
                  <div key={i} className="heart" style={{
                    left: `${Math.random() * 100}%`,
                    fontSize: `${15 + Math.random() * 15}px`,
                    animationDuration: `${3 + Math.random() * 2}s`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}>❤️</div>
                ))}
              </div>
            )}
            {effect.type === 'stars' && (
              <div className="stars-container">
                {Array.from({ length: Math.floor(effect.intensity / 3) }).map((_, i) => (
                  <div key={i} className="star" style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDuration: `${1 + Math.random()}s`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}>⭐</div>
                ))}
              </div>
            )}
            {effect.type === 'filmGrain' && (
              <div className="film-grain" style={{ opacity: effect.opacity * 0.3 }} />
            )}
            {effect.type === 'vignette' && (
              <div className="vignette" style={{ opacity: effect.opacity }} />
            )}
            {effect.type === 'vhs' && (
              <div className="vhs-effect" style={{ opacity: effect.opacity * 0.5 }} />
            )}
            {effect.type === 'scanlines' && (
              <div className="scanlines" style={{ opacity: effect.opacity * 0.3 }} />
            )}
            {effect.type === 'glitch' && (
              <div className="glitch-effect" style={{ '--glitch-intensity': effect.intensity } as React.CSSProperties} />
            )}
            {effect.type === 'rainbow' && (
              <div className="rainbow-overlay" style={{ opacity: effect.opacity * 0.3 }} />
            )}
            {effect.type === 'bokeh' && (
              <div className="bokeh-effect">
                {Array.from({ length: Math.floor(effect.intensity / 5) }).map((_, i) => (
                  <div key={i} className="bokeh-circle" style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${50 + Math.random() * 100}px`,
                    height: `${50 + Math.random() * 100}px`,
                  }} />
                ))}
              </div>
            )}
            {effect.type === 'lightRays' && (
              <div className="light-rays" style={{ opacity: effect.opacity * 0.4 }} />
            )}
          </div>
        );
      })}
    </>
  );
}

export function Preview({
  slides,
  isPlaying,
  currentPreviewIndex,
  aspectRatio,
  audioSettings,
  onPlay,
  onPause,
  onNextSlide,
  onPreviousSlide,
  onSetIndex,
}: PreviewProps) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  
  const currentSlide = slides[currentPreviewIndex] || null;
  
  // Calculate total duration
  const totalDuration = useMemo(() => 
    slides.reduce((acc, slide) => acc + slide.duration, 0),
  [slides]);
  
  // Calculate current time position
  const currentTimePosition = useMemo(() => {
    let time = 0;
    for (let i = 0; i < currentPreviewIndex; i++) {
      time += slides[i]?.duration || 0;
    }
    return time;
  }, [slides, currentPreviewIndex]);

  // Animation key for transitions
  const animationKey = useMemo(() => 
    `${currentPreviewIndex}-${currentSlide?.transition || 'fade'}`,
  [currentPreviewIndex, currentSlide?.transition]);

  const displayTime = currentTimePosition + elapsedTime;

  // Reset elapsed time when slide changes
  const prevIndexRef = useRef(currentPreviewIndex);
  if (prevIndexRef.current !== currentPreviewIndex) {
    prevIndexRef.current = currentPreviewIndex;
    setElapsedTime(0);
    startTimeRef.current = Date.now();
  }

  // Audio playback sync
  useEffect(() => {
    if (!audioSettings?.enabled || !audioSettings?.track) return;
    
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {});
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, audioSettings?.enabled, audioSettings?.track]);

  // Initialize audio element
  useEffect(() => {
    if (audioSettings?.track?.url) {
      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      audioRef.current.src = audioSettings.track.url;
      audioRef.current.loop = audioSettings.loop;
      audioRef.current.volume = audioSettings.volume * (isMuted ? 0 : 1);
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioSettings?.track?.url, audioSettings?.loop, audioSettings?.volume, isMuted]);

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying || !currentSlide) {
      return;
    }

    startTimeRef.current = Date.now();

    timerRef.current = setTimeout(() => {
      if (currentPreviewIndex < slides.length - 1) {
        onNextSlide();
      } else {
        onSetIndex(0);
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
        }
      }
    }, currentSlide.duration * 1000);

    const intervalId = setInterval(() => {
      setElapsedTime((Date.now() - startTimeRef.current) / 1000);
    }, 100);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      clearInterval(intervalId);
    };
  }, [isPlaying, currentPreviewIndex, currentSlide, slides.length, onNextSlide, onSetIndex]);

  const animationClass = currentSlide ? transitionClasses[currentSlide.transition] || transitionClasses.fade : '';
  const transitionDuration = currentSlide?.transitionDuration || 500;

  // Get text style
  const getTextStyle = (): React.CSSProperties => {
    if (!currentSlide?.textStyle) return {};
    
    const style = currentSlide.textStyle;
    const baseStyle: React.CSSProperties = {
      fontSize: `${style.fontSize}px`,
      fontWeight: style.fontWeight,
      color: style.color,
      letterSpacing: style.letterSpacing ? `${style.letterSpacing}px` : undefined,
      lineHeight: style.lineHeight,
      textTransform: style.textTransform,
    };

    if (style.shadowColor || style.shadowBlur) {
      baseStyle.textShadow = `${style.shadowOffsetX || 2}px ${style.shadowOffsetY || 2}px ${style.shadowBlur || 4}px ${style.shadowColor || 'rgba(0,0,0,0.7)'}`;
    }

    if (style.backgroundColor) {
      baseStyle.backgroundColor = style.backgroundColor;
      baseStyle.padding = '8px 16px';
      baseStyle.borderRadius = style.borderRadius ? `${style.borderRadius}px` : '4px';
      if (style.backgroundOpacity !== undefined) {
        const hex = style.backgroundColor.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        baseStyle.backgroundColor = `rgba(${r}, ${g}, ${b}, ${style.backgroundOpacity})`;
      }
    }

    if (style.borderColor && style.borderWidth) {
      baseStyle.border = `${style.borderWidth}px solid ${style.borderColor}`;
      if (!style.backgroundColor) {
        baseStyle.padding = '8px 16px';
      }
    }

    if (style.position === 'top') {
      baseStyle.top = '15%';
    } else if (style.position === 'center') {
      baseStyle.top = '50%';
      baseStyle.transform = 'translateY(-50%)';
    } else {
      baseStyle.bottom = '15%';
    }

    return baseStyle;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Preview</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded">
            {aspectRatio}
          </span>
          <span className="text-sm text-muted-foreground">
            {slides.length > 0 ? `${currentPreviewIndex + 1} / ${slides.length}` : 'No slides'}
          </span>
          {audioSettings?.enabled && audioSettings?.track && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
            </Button>
          )}
        </div>
      </div>
      
      <Card className="overflow-hidden">
        <div className="flex items-center justify-center p-4 bg-muted/30">
          <div 
            className="bg-black relative flex items-center justify-center overflow-hidden rounded-lg"
            style={aspectRatioStyles[aspectRatio]}
          >
            {currentSlide ? (
              <div className="absolute inset-0 overflow-hidden">
                {/* Blurred background layer */}
                {currentSlide.useBlurredBackground && (
                  <div className="absolute inset-0 scale-125 blur-xl opacity-80">
                    <img
                      src={currentSlide.imageUrl}
                      alt=""
                      className="w-full h-full object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                )}
                
                {/* Background effect layer */}
                {currentSlide.backgroundEffect && currentSlide.backgroundEffect.type !== 'none' && (
                  <div 
                    className={cn(
                      'absolute inset-0',
                      currentSlide.backgroundEffect.animated && 'animated-bg'
                    )}
                    style={{
                      background: currentSlide.backgroundEffect.color2 
                        ? `linear-gradient(135deg, ${currentSlide.backgroundEffect.color1}, ${currentSlide.backgroundEffect.color2})`
                        : currentSlide.backgroundEffect.color1,
                      opacity: currentSlide.backgroundEffect.opacity,
                      filter: `blur(${currentSlide.backgroundEffect.blur}px)`,
                    }}
                  />
                )}
                
                {/* Main image with continuous Ken Burns */}
                <div
                  key={animationKey}
                  className={cn(
                    'absolute inset-0',
                    animationClass,
                    currentSlide.kenBurns?.enabled && currentSlide.kenBurns.type !== 'none' && 'ken-burns-active'
                  )}
                  style={{
                    animationDuration: `${transitionDuration}ms`,
                    animationFillMode: 'forwards',
                    '--kb-duration': `${currentSlide.duration}s`,
                    ...(currentSlide.kenBurns?.enabled && currentSlide.kenBurns.type !== 'none' 
                      ? kenBurnsStyles[currentSlide.kenBurns.type] 
                      : {}),
                  } as React.CSSProperties}
                >
                  <img
                    src={currentSlide.imageUrl}
                    alt={`Slide ${currentPreviewIndex + 1}`}
                    className="w-full h-full object-cover"
                    style={{
                      objectFit: currentSlide.imageTransform?.fit || 'cover',
                    }}
                    crossOrigin="anonymous"
                  />
                </div>
                
                {/* Overlay Effects */}
                <OverlayEffectRenderer effects={currentSlide.overlayEffects || []} />
                
                {/* Text overlay */}
                {currentSlide.text && (
                  <div
                    key={`text-${animationKey}`}
                    className={cn(
                      'absolute left-0 right-0 text-center animate-fade-in-text'
                    )}
                    style={{
                      ...getTextStyle(),
                      animationDuration: `${transitionDuration}ms`,
                      animationDelay: `${transitionDuration * 0.3}ms`,
                      animationFillMode: 'forwards',
                    }}
                  >
                    {currentSlide.text}
                  </div>
                )}
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <p className="text-lg font-medium mb-2">No Slides</p>
                  <p className="text-sm">Add images to create your slideshow</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
      
      {/* Controls */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            onClick={onPreviousSlide}
            disabled={slides.length === 0}
          >
            <SkipBack className="w-4 h-4" />
          </Button>
          
          {isPlaying ? (
            <Button
              variant="default"
              size="icon"
              onClick={onPause}
              disabled={slides.length === 0}
            >
              <Pause className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              variant="default"
              size="icon"
              onClick={onPlay}
              disabled={slides.length === 0}
            >
              <Play className="w-4 h-4" />
            </Button>
          )}
          
          <Button
            variant="outline"
            size="icon"
            onClick={onNextSlide}
            disabled={slides.length === 0}
          >
            <SkipForward className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex-1 flex items-center gap-2">
          <span className="text-xs text-muted-foreground min-w-[40px]">
            {displayTime.toFixed(1)}s
          </span>
          <Slider
            value={[currentPreviewIndex]}
            onValueChange={([value]) => {
              onPause();
              onSetIndex(value);
            }}
            max={Math.max(0, slides.length - 1)}
            step={1}
            disabled={slides.length === 0}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground min-w-[40px]">
            {totalDuration.toFixed(1)}s
          </span>
        </div>
      </div>
    </div>
  );
}
