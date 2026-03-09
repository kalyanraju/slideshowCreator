'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Download,
  FileVideo,
  Loader2,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import type { Slide, ExportSettings, ExportProgress, AspectRatio, AudioSettings, OverlayEffect } from '@/lib/slideshow/types';
import { RESOLUTION_CONFIG, OVERLAY_EFFECTS } from '@/lib/slideshow/types';

interface ExportPanelProps {
  slides: Slide[];
  settings: ExportSettings;
  audioSettings: AudioSettings;
  aspectRatio: AspectRatio;
  totalDuration: number;
  onUpdateSettings: (settings: Partial<ExportSettings>) => void;
}

// Seeded random for consistent particle positions across frames
function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function ExportPanel({
  slides,
  settings,
  audioSettings,
  aspectRatio,
  totalDuration,
  onUpdateSettings,
}: ExportPanelProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  const resolution = RESOLUTION_CONFIG[settings.resolution];
  const fps = settings.fps;

  // Render overlay effects on canvas
  const renderOverlayEffects = useCallback((
    ctx: CanvasRenderingContext2D,
    effects: OverlayEffect[],
    width: number,
    height: number,
    frameNumber: number,
    slideTime: number
  ) => {
    effects.forEach((effect, effectIndex) => {
      const config = OVERLAY_EFFECTS.find(e => e.type === effect.type);
      if (!config) return;

      const intensity = effect.intensity;
      const opacity = effect.opacity;
      const speed = effect.speed;
      const seed = effectIndex * 1000;

      ctx.save();
      ctx.globalAlpha = opacity;

      switch (effect.type) {
        case 'snow': {
          const count = Math.floor(intensity / 2);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const fallSpeed = (1 + seededRandom(seed + i + 1) * 2) * speed;
            const y = ((frameNumber * fallSpeed + particleSeed * height * 10) % (height + 20)) - 10;
            const size = 3 + seededRandom(seed + i + 2) * 5;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fill();
          }
          break;
        }

        case 'rain': {
          const count = Math.floor(intensity);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const fallSpeed = (5 + seededRandom(seed + i + 1) * 10) * speed;
            const y = ((frameNumber * fallSpeed + particleSeed * height * 10) % (height + 30)) - 30;
            const length = 15 + seededRandom(seed + i + 2) * 10;
            
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + length);
            ctx.strokeStyle = 'rgba(174, 194, 224, 0.6)';
            ctx.lineWidth = 2;
            ctx.stroke();
          }
          break;
        }

        case 'sparkles': {
          const count = Math.floor(intensity / 3);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const y = seededRandom(seed + i + 1) * height;
            const phase = (frameNumber * speed * 0.1 + particleSeed * 10) % (Math.PI * 2);
            const scale = Math.abs(Math.sin(phase));
            const size = 3 + seededRandom(seed + i + 2) * 4;
            
            ctx.beginPath();
            ctx.arc(x, y, size * scale, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${scale})`;
            ctx.fill();
          }
          break;
        }

        case 'confetti': {
          const count = Math.floor(intensity / 2);
          const colors = ['#ff0', '#f0f', '#0ff', '#f00', '#0f0'];
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const fallSpeed = (2 + seededRandom(seed + i + 1) * 3) * speed;
            const y = ((frameNumber * fallSpeed + particleSeed * height * 10) % (height + 20)) - 20;
            const size = 6 + seededRandom(seed + i + 2) * 6;
            const rotation = frameNumber * 0.1 * speed + particleSeed * 10;
            
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);
            ctx.fillStyle = colors[i % colors.length];
            ctx.fillRect(-size / 2, -size / 4, size, size / 2);
            ctx.restore();
          }
          break;
        }

        case 'bubbles': {
          const count = Math.floor(intensity / 3);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const riseSpeed = (0.5 + seededRandom(seed + i + 1)) * speed;
            const y = height - ((frameNumber * riseSpeed + particleSeed * height * 10) % (height + 30)) + 30;
            const size = 8 + seededRandom(seed + i + 2) * 15;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
            
            // Highlight
            ctx.beginPath();
            ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.fill();
          }
          break;
        }

        case 'hearts': {
          const count = Math.floor(intensity / 4);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const fallSpeed = (0.5 + seededRandom(seed + i + 1)) * speed;
            const y = ((frameNumber * fallSpeed + particleSeed * height * 5) % (height + 30)) - 30;
            const size = 12 + seededRandom(seed + i + 2) * 10;
            
            ctx.save();
            ctx.translate(x, y);
            ctx.fillStyle = 'rgba(255, 100, 150, 0.8)';
            ctx.font = `${size}px Arial`;
            ctx.textAlign = 'center';
            ctx.fillText('❤', 0, 0);
            ctx.restore();
          }
          break;
        }

        case 'stars': {
          const count = Math.floor(intensity / 3);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const y = seededRandom(seed + i + 1) * height;
            const phase = (frameNumber * speed * 0.05 + particleSeed * 10) % (Math.PI * 2);
            const scale = 0.5 + Math.abs(Math.sin(phase)) * 0.5;
            const size = 10 + seededRandom(seed + i + 2) * 8;
            
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(scale, scale);
            ctx.font = `${size}px Arial`;
            ctx.textAlign = 'center';
            ctx.fillText('⭐', 0, 0);
            ctx.restore();
          }
          break;
        }

        case 'fireflies': {
          const count = Math.floor(intensity / 3);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const baseX = particleSeed * width;
            const baseY = seededRandom(seed + i + 1) * height;
            const wobbleX = Math.sin(frameNumber * 0.02 * speed + particleSeed * 10) * 30;
            const wobbleY = Math.cos(frameNumber * 0.015 * speed + particleSeed * 5) * 30;
            const x = baseX + wobbleX;
            const y = baseY + wobbleY;
            const phase = (frameNumber * speed * 0.05 + particleSeed * 10) % (Math.PI * 2);
            const glow = 0.3 + Math.abs(Math.sin(phase)) * 0.7;
            const size = 3 + seededRandom(seed + i + 2) * 4;
            
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
            gradient.addColorStop(0, `rgba(255, 255, 150, ${glow})`);
            gradient.addColorStop(1, 'rgba(255, 255, 150, 0)');
            ctx.beginPath();
            ctx.arc(x, y, size * 3, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
          }
          break;
        }

        case 'leaves': {
          const count = Math.floor(intensity / 2);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const fallSpeed = (1 + seededRandom(seed + i + 1) * 2) * speed;
            const y = ((frameNumber * fallSpeed + particleSeed * height * 10) % (height + 30)) - 30;
            const size = 12 + seededRandom(seed + i + 2) * 8;
            const rotation = frameNumber * 0.05 * speed + particleSeed * 10;
            
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);
            ctx.font = `${size}px Arial`;
            ctx.textAlign = 'center';
            ctx.fillText('🍂', 0, 0);
            ctx.restore();
          }
          break;
        }

        case 'petals': {
          const count = Math.floor(intensity / 3);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const fallSpeed = (0.5 + seededRandom(seed + i + 1)) * speed;
            const y = ((frameNumber * fallSpeed + particleSeed * height * 10) % (height + 20)) - 20;
            const size = 10 + seededRandom(seed + i + 2) * 8;
            const rotation = frameNumber * 0.03 * speed + particleSeed * 10;
            
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);
            ctx.font = `${size}px Arial`;
            ctx.textAlign = 'center';
            ctx.fillText('🌸', 0, 0);
            ctx.restore();
          }
          break;
        }

        case 'vignette': {
          const gradient = ctx.createRadialGradient(
            width / 2, height / 2, 0,
            width / 2, height / 2, Math.max(width, height) * 0.7
          );
          gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
          gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
          gradient.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, width, height);
          break;
        }

        case 'filmGrain': {
          const imageData = ctx.getImageData(0, 0, width, height);
          const data = imageData.data;
          const grainAmount = intensity * 0.01 * opacity;
          
          for (let j = 0; j < data.length; j += 4) {
            const noise = (seededRandom(frameNumber + j) - 0.5) * 50 * grainAmount;
            data[j] = Math.min(255, Math.max(0, data[j] + noise));
            data[j + 1] = Math.min(255, Math.max(0, data[j + 1] + noise));
            data[j + 2] = Math.min(255, Math.max(0, data[j + 2] + noise));
          }
          ctx.putImageData(imageData, 0, 0);
          break;
        }

        case 'scanlines': {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
          for (let y = 0; y < height; y += 4) {
            ctx.fillRect(0, y, width, 2);
          }
          break;
        }

        case 'bokeh': {
          const count = Math.floor(intensity / 5);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const y = seededRandom(seed + i + 1) * height;
            const size = 30 + seededRandom(seed + i + 2) * 70;
            const phase = (frameNumber * speed * 0.01 + particleSeed * 10) % (Math.PI * 2);
            const alpha = 0.1 + Math.abs(Math.sin(phase)) * 0.2;
            
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
            gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
          }
          break;
        }

        case 'lightRays': {
          const rayX = width * 0.3;
          const rayY = height * 0.3;
          const gradient = ctx.createRadialGradient(rayX, rayY, 0, rayX, rayY, Math.max(width, height));
          gradient.addColorStop(0, `rgba(255, 255, 200, ${opacity * 0.4})`);
          gradient.addColorStop(0.3, `rgba(255, 255, 200, ${opacity * 0.2})`);
          gradient.addColorStop(1, 'rgba(255, 255, 200, 0)');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, width, height);
          break;
        }

        case 'rainbow': {
          const hueShift = (frameNumber * speed) % 360;
          const gradient = ctx.createLinearGradient(0, 0, width, height);
          gradient.addColorStop(0, `hsla(${hueShift}, 100%, 50%, 0.1)`);
          gradient.addColorStop(0.25, `hsla(${(hueShift + 60) % 360}, 100%, 50%, 0.1)`);
          gradient.addColorStop(0.5, `hsla(${(hueShift + 120) % 360}, 100%, 50%, 0.1)`);
          gradient.addColorStop(0.75, `hsla(${(hueShift + 180) % 360}, 100%, 50%, 0.1)`);
          gradient.addColorStop(1, `hsla(${(hueShift + 240) % 360}, 100%, 50%, 0.1)`);
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, width, height);
          break;
        }

        case 'glitch': {
          if (Math.random() < 0.1 * speed) {
            const glitchY = Math.random() * height;
            const glitchHeight = 5 + Math.random() * 20;
            const glitchOffset = (Math.random() - 0.5) * 30 * intensity / 50;
            
            const imageData = ctx.getImageData(0, glitchY, width, glitchHeight);
            ctx.putImageData(imageData, glitchOffset, glitchY);
          }
          break;
        }

        case 'fireworks': {
          const count = Math.floor(intensity / 10);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const baseX = particleSeed * width;
            const baseY = seededRandom(seed + i + 1) * height * 0.6;
            const phase = (frameNumber * speed * 0.02 + particleSeed * 5) % 1;
            
            // Explosion
            const sparkCount = 12;
            const colors = ['#ff0', '#f00', '#0ff', '#f0f', '#fff'];
            for (let j = 0; j < sparkCount; j++) {
              const angle = (j / sparkCount) * Math.PI * 2;
              const distance = phase * 50;
              const x = baseX + Math.cos(angle) * distance;
              const y = baseY + Math.sin(angle) * distance + phase * 20;
              const size = (1 - phase) * 4;
              
              ctx.beginPath();
              ctx.arc(x, y, size, 0, Math.PI * 2);
              ctx.fillStyle = colors[i % colors.length];
              ctx.globalAlpha = opacity * (1 - phase);
              ctx.fill();
            }
          }
          break;
        }

        case 'dots': {
          const dotSize = 2 + intensity * 0.05;
          const spacing = 15;
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.3})`;
          for (let x = 0; x < width; x += spacing) {
            for (let y = 0; y < height; y += spacing) {
              ctx.beginPath();
              ctx.arc(x, y, dotSize, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          break;
        }

        case 'lines': {
          const lineSpacing = 20 + intensity * 0.5;
          const lineWidth = 1;
          ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.2})`;
          ctx.lineWidth = lineWidth;
          
          const offset = (frameNumber * speed) % lineSpacing;
          for (let x = -lineSpacing + offset; x < width + lineSpacing; x += lineSpacing) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
          }
          break;
        }

        case 'circles':
        case 'squares':
        case 'triangles': {
          const count = Math.floor(intensity / 5);
          for (let i = 0; i < count; i++) {
            const particleSeed = seededRandom(seed + i);
            const x = particleSeed * width;
            const y = seededRandom(seed + i + 1) * height;
            const size = 10 + seededRandom(seed + i + 2) * 30;
            const alpha = 0.1 + seededRandom(seed + i + 3) * 0.2;
            
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * opacity})`;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * opacity * 0.5})`;
            ctx.lineWidth = 1;
            
            if (effect.type === 'circles') {
              ctx.beginPath();
              ctx.arc(x, y, size, 0, Math.PI * 2);
              ctx.stroke();
            } else if (effect.type === 'squares') {
              ctx.strokeRect(x - size / 2, y - size / 2, size, size);
            } else {
              ctx.beginPath();
              ctx.moveTo(x, y - size / 2);
              ctx.lineTo(x + size / 2, y + size / 2);
              ctx.lineTo(x - size / 2, y + size / 2);
              ctx.closePath();
              ctx.stroke();
            }
          }
          break;
        }
      }

      ctx.restore();
    });
  }, []);

  const exportVideo = useCallback(async () => {
    if (slides.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsExporting(true);
    setProgress({ stage: 'preparing', progress: 0, currentSlide: 0, totalSlides: slides.length, message: 'Preparing export...' });
    chunksRef.current = [];

    // Set canvas size based on aspect ratio
    let width = resolution.width;
    let height = resolution.height;
    
    if (aspectRatio === '9:16') {
      width = Math.round(height * 9 / 16);
    } else if (aspectRatio === '1:1') {
      width = height;
    } else if (aspectRatio === '4:3') {
      width = Math.round(height * 4 / 3);
    }

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setProgress({ stage: 'error', progress: 0, currentSlide: 0, totalSlides: slides.length, message: 'Could not get canvas context' });
      setIsExporting(false);
      return;
    }

    // Create MediaRecorder
    try {
      const stream = canvas.captureStream(fps);
      
      // Set up audio if available
      let audioStarted = false;
      if (audioSettings?.enabled && audioSettings?.track?.url) {
        try {
          const audioContext = new AudioContext();
          audioContextRef.current = audioContext;
          
          const audioElement = new Audio();
          audioElementRef.current = audioElement;
          audioElement.crossOrigin = 'anonymous';
          audioElement.src = audioSettings.track.url;
          audioElement.loop = audioSettings.loop;
          audioElement.volume = audioSettings.volume;
          
          await new Promise<void>((resolve, reject) => {
            audioElement.oncanplaythrough = () => resolve();
            audioElement.onerror = () => reject(new Error('Failed to load audio'));
            audioElement.load();
          });
          
          const source = audioContext.createMediaElementSource(audioElement);
          const destination = audioContext.createMediaStreamDestination();
          
          // Connect source to both destination (for recording) and speakers
          source.connect(destination);
          
          // Add audio track to stream
          destination.stream.getAudioTracks().forEach(track => {
            stream.addTrack(track);
          });
          
          // Start audio playback
          await audioElement.play();
          audioStarted = true;
        } catch (audioError) {
          console.warn('Audio setup failed, continuing without audio:', audioError);
        }
      }

      // Check supported mime types
      let mimeType = 'video/webm;codecs=vp9';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm;codecs=vp8';
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = 'video/webm';
        }
      }

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: settings.quality === 'high' ? 8000000 : settings.quality === 'medium' ? 4000000 : 2000000,
      });

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        // Stop audio
        if (audioElementRef.current) {
          audioElementRef.current.pause();
          audioElementRef.current = null;
        }
        if (audioContextRef.current) {
          audioContextRef.current.close();
          audioContextRef.current = null;
        }
        
        const blob = new Blob(chunksRef.current, { type: mimeType });
        setVideoBlob(blob);
        setProgress({ stage: 'complete', progress: 100, currentSlide: slides.length, totalSlides: slides.length, message: 'Export complete!' });
        setIsExporting(false);
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();

      // Render each slide
      let totalFrames = 0;
      slides.forEach(slide => {
        totalFrames += Math.round(slide.duration * fps);
      });

      let currentFrame = 0;

      for (let slideIndex = 0; slideIndex < slides.length; slideIndex++) {
        const slide = slides[slideIndex];
        const slideFrames = Math.round(slide.duration * fps);
        const transitionFrames = Math.round((slide.transitionDuration / 1000) * fps);

        setProgress({
          stage: 'rendering',
          progress: Math.round((currentFrame / totalFrames) * 100),
          currentSlide: slideIndex + 1,
          totalSlides: slides.length,
          message: `Rendering slide ${slideIndex + 1}...`,
        });

        // Load image
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = slide.imageUrl;
        });

        // Render each frame of this slide
        for (let frame = 0; frame < slideFrames; frame++) {
          const progress = frame / slideFrames;
          
          // Clear canvas
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, width, height);

          // Draw blurred background if enabled
          if (slide.useBlurredBackground) {
            ctx.save();
            ctx.filter = 'blur(20px)';
            ctx.globalAlpha = 0.8;
            ctx.scale(1.3, 1.3);
            ctx.drawImage(img, -width * 0.15, -height * 0.15, width * 1.3, height * 1.3);
            ctx.restore();
          }

          // Draw background effect if present
          if (slide.backgroundEffect && slide.backgroundEffect.type !== 'none') {
            ctx.save();
            ctx.globalAlpha = slide.backgroundEffect.opacity;
            
            if (slide.backgroundEffect.color2) {
              const gradient = ctx.createLinearGradient(0, 0, width, height);
              gradient.addColorStop(0, slide.backgroundEffect.color1);
              gradient.addColorStop(1, slide.backgroundEffect.color2);
              ctx.fillStyle = gradient;
            } else {
              ctx.fillStyle = slide.backgroundEffect.color1;
            }
            
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
          }

          // Calculate transform
          ctx.save();
          
          // Apply Ken Burns effect
          let scale = 1;
          let panX = 0;
          let panY = 0;
          
          if (slide.kenBurns?.enabled) {
            const kbProgress = progress;
            const intensity = (slide.kenBurns.intensity || 5) / 5;
            
            switch (slide.kenBurns.type) {
              case 'zoomIn':
                scale = 1 + kbProgress * 0.2 * intensity;
                break;
              case 'zoomOut':
                scale = 1.2 * intensity - kbProgress * 0.2 * intensity;
                break;
              case 'panLeft':
                panX = -kbProgress * 10 * intensity;
                scale = 1.1;
                break;
              case 'panRight':
                panX = kbProgress * 10 * intensity;
                scale = 1.1;
                break;
              case 'panUp':
                panY = -kbProgress * 10 * intensity;
                scale = 1.1;
                break;
              case 'panDown':
                panY = kbProgress * 10 * intensity;
                scale = 1.1;
                break;
              case 'zoomInPanLeft':
                scale = 1 + kbProgress * 0.15 * intensity;
                panX = -kbProgress * 5 * intensity;
                break;
              case 'zoomInPanRight':
                scale = 1 + kbProgress * 0.15 * intensity;
                panX = kbProgress * 5 * intensity;
                break;
              case 'zoomOutPanLeft':
                scale = 1.2 * intensity - kbProgress * 0.15 * intensity;
                panX = -kbProgress * 5 * intensity;
                break;
              case 'zoomOutPanRight':
                scale = 1.2 * intensity - kbProgress * 0.15 * intensity;
                panX = kbProgress * 5 * intensity;
                break;
              case 'zoomInPanUp':
                scale = 1 + kbProgress * 0.15 * intensity;
                panY = -kbProgress * 5 * intensity;
                break;
              case 'zoomInPanDown':
                scale = 1 + kbProgress * 0.15 * intensity;
                panY = kbProgress * 5 * intensity;
                break;
              case 'zoomOutPanUp':
                scale = 1.2 * intensity - kbProgress * 0.15 * intensity;
                panY = -kbProgress * 5 * intensity;
                break;
              case 'zoomOutPanDown':
                scale = 1.2 * intensity - kbProgress * 0.15 * intensity;
                panY = kbProgress * 5 * intensity;
                break;
              default:
                scale = 1 + kbProgress * 0.15 * intensity;
            }
          }

          // Apply image transform
          if (slide.imageTransform) {
            scale *= slide.imageTransform.scale;
            panX += slide.imageTransform.panX;
            panY += slide.imageTransform.panY;
          }

          // Apply transition effect
          if (frame < transitionFrames) {
            const transitionProgress = frame / transitionFrames;
            
            switch (slide.transition) {
              case 'fade':
                ctx.globalAlpha = transitionProgress;
                break;
              case 'slideLeft':
                ctx.translate(width * (1 - transitionProgress), 0);
                break;
              case 'slideRight':
                ctx.translate(-width * (1 - transitionProgress), 0);
                break;
              case 'slideUp':
                ctx.translate(0, height * (1 - transitionProgress));
                break;
              case 'slideDown':
                ctx.translate(0, -height * (1 - transitionProgress));
                break;
              case 'zoomIn':
                const zoomScale = transitionProgress;
                ctx.translate(width / 2, height / 2);
                ctx.scale(zoomScale, zoomScale);
                ctx.translate(-width / 2, -height / 2);
                break;
              case 'zoomOut':
                const zoomOutScale = 1.5 - transitionProgress * 0.5;
                ctx.translate(width / 2, height / 2);
                ctx.scale(zoomOutScale, zoomOutScale);
                ctx.translate(-width / 2, -height / 2);
                break;
              case 'flipX':
                ctx.translate(width / 2, height / 2);
                ctx.scale(Math.cos(transitionProgress * Math.PI / 2), 1);
                ctx.translate(-width / 2, -height / 2);
                break;
              case 'flipY':
                ctx.translate(width / 2, height / 2);
                ctx.scale(1, Math.cos(transitionProgress * Math.PI / 2));
                ctx.translate(-width / 2, -height / 2);
                break;
              case 'rotate':
                ctx.translate(width / 2, height / 2);
                ctx.rotate(transitionProgress * Math.PI * 2);
                ctx.scale(transitionProgress, transitionProgress);
                ctx.translate(-width / 2, -height / 2);
                break;
              case 'wipeLeft':
                ctx.beginPath();
                ctx.rect(0, 0, width * transitionProgress, height);
                ctx.clip();
                break;
              case 'wipeRight':
                ctx.beginPath();
                ctx.rect(width * (1 - transitionProgress), 0, width * transitionProgress, height);
                ctx.clip();
                break;
              case 'dissolve':
                ctx.globalAlpha = transitionProgress;
                ctx.filter = `blur(${(1 - transitionProgress) * 10}px)`;
                break;
            }
          }

          // Draw image
          ctx.translate(width / 2, height / 2);
          ctx.scale(scale, scale);
          ctx.translate(-width / 2 + panX, -height / 2 + panY);

          // Calculate image dimensions to cover canvas
          const imgAspect = img.width / img.height;
          const canvasAspect = width / height;
          let drawWidth, drawHeight;
          
          if (imgAspect > canvasAspect) {
            drawHeight = height;
            drawWidth = height * imgAspect;
          } else {
            drawWidth = width;
            drawHeight = width / imgAspect;
          }

          const drawX = (width - drawWidth) / 2;
          const drawY = (height - drawHeight) / 2;

          ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
          ctx.restore();

          // Render overlay effects
          if (slide.overlayEffects && slide.overlayEffects.length > 0) {
            renderOverlayEffects(ctx, slide.overlayEffects, width, height, currentFrame, progress * slide.duration);
          }

          // Draw text
          if (slide.text && frame >= transitionFrames * 0.3) {
            const textProgress = Math.min(1, (frame - transitionFrames * 0.3) / (transitionFrames * 0.5));
            const style = slide.textStyle;
            
            ctx.save();
            ctx.globalAlpha = textProgress;
            ctx.fillStyle = style.color;
            ctx.font = `${style.fontWeight} ${style.fontSize * (width / 1280)}px sans-serif`;
            ctx.textAlign = 'center';
            
            // Text shadow
            if (style.shadowBlur) {
              ctx.shadowColor = style.shadowColor || 'rgba(0,0,0,0.7)';
              ctx.shadowBlur = style.shadowBlur;
              ctx.shadowOffsetX = style.shadowOffsetX || 2;
              ctx.shadowOffsetY = style.shadowOffsetY || 2;
            }

            let textY = height / 2;
            if (style.position === 'top') {
              textY = height * 0.15;
            } else if (style.position === 'bottom') {
              textY = height * 0.85;
            }

            // Background
            if (style.backgroundColor) {
              const metrics = ctx.measureText(slide.text);
              const padding = 16 * (width / 1280);
              ctx.fillStyle = style.backgroundColor;
              ctx.globalAlpha = (style.backgroundOpacity ?? 0.5) * textProgress;
              ctx.fillRect(
                (width - metrics.width) / 2 - padding,
                textY - style.fontSize * (width / 1280) / 2 - padding / 2,
                metrics.width + padding * 2,
                style.fontSize * (width / 1280) + padding
              );
              ctx.globalAlpha = textProgress;
              ctx.fillStyle = style.color;
            }

            ctx.fillText(slide.text, width / 2, textY);
            ctx.restore();
          }

          currentFrame++;
          
          // Wait for next frame
          await new Promise(resolve => setTimeout(resolve, 1000 / fps));
        }
      }

      // Stop recording
      mediaRecorder.stop();
      
    } catch (error) {
      console.error('Export error:', error);
      
      // Clean up audio on error
      if (audioElementRef.current) {
        audioElementRef.current.pause();
        audioElementRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      
      setProgress({
        stage: 'error',
        progress: 0,
        currentSlide: 0,
        totalSlides: slides.length,
        message: error instanceof Error ? error.message : 'Export failed',
      });
      setIsExporting(false);
    }
  }, [slides, settings, aspectRatio, fps, resolution, audioSettings, renderOverlayEffects]);

  const downloadVideo = useCallback(() => {
    if (!videoBlob) return;
    
    const url = URL.createObjectURL(videoBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `slideshow-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [videoBlob]);

  const getProgressColor = () => {
    if (!progress) return 'bg-primary';
    if (progress.stage === 'error') return 'bg-destructive';
    if (progress.stage === 'complete') return 'bg-green-500';
    return 'bg-primary';
  };

  return (
    <>
      <Button
        variant="default"
        size="sm"
        className="gap-1"
        onClick={() => setShowSettings(true)}
        disabled={slides.length === 0 || isExporting}
      >
        <FileVideo className="w-4 h-4" />
        Export
      </Button>

      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Export Video</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Resolution */}
            <div className="space-y-2">
              <Label>Resolution</Label>
              <Select
                value={settings.resolution}
                onValueChange={(value) => onUpdateSettings({ resolution: value as ExportSettings['resolution'] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="480p">480p (SD)</SelectItem>
                  <SelectItem value="720p">720p (HD)</SelectItem>
                  <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                  <SelectItem value="4k">4K (Ultra HD)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Quality */}
            <div className="space-y-2">
              <Label>Quality</Label>
              <Select
                value={settings.quality}
                onValueChange={(value) => onUpdateSettings({ quality: value as ExportSettings['quality'] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low (Fast)</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High (Best)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* FPS */}
            <div className="space-y-2">
              <Label>Frame Rate: {settings.fps} FPS</Label>
              <Slider
                value={[settings.fps]}
                onValueChange={([value]) => onUpdateSettings({ fps: value })}
                min={15}
                max={60}
                step={5}
              />
            </div>

            {/* Audio info */}
            {audioSettings?.enabled && audioSettings?.track && (
              <div className="text-sm text-muted-foreground bg-muted p-2 rounded">
                Audio: {audioSettings.track.name} ({Math.floor(audioSettings.track.duration)}s)
              </div>
            )}

            {/* Progress */}
            {progress && (
              <Card className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{progress.message}</span>
                    {progress.stage === 'complete' && <CheckCircle className="w-5 h-5 text-green-500" />}
                    {progress.stage === 'error' && <AlertCircle className="w-5 h-5 text-destructive" />}
                    {isExporting && <Loader2 className="w-5 h-5 animate-spin" />}
                  </div>
                  <Progress value={progress.progress} className={getProgressColor()} />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Slide {progress.currentSlide} / {progress.totalSlides}</span>
                    <span>{progress.progress}%</span>
                  </div>
                </div>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-2">
              {!isExporting && !videoBlob && (
                <Button className="flex-1" onClick={exportVideo}>
                  <FileVideo className="w-4 h-4 mr-2" />
                  Start Export
                </Button>
              )}
              {isExporting && (
                <Button variant="destructive" className="flex-1" onClick={() => {
                  mediaRecorderRef.current?.stop();
                  if (audioElementRef.current) {
                    audioElementRef.current.pause();
                  }
                  setIsExporting(false);
                }}>
                  Cancel
                </Button>
              )}
              {videoBlob && !isExporting && (
                <Button className="flex-1" onClick={downloadVideo}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Video
                </Button>
              )}
            </div>

            {videoBlob && (
              <p className="text-xs text-center text-muted-foreground">
                File size: {(videoBlob.size / 1024 / 1024).toFixed(2)} MB
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Hidden canvas for rendering */}
      <canvas ref={canvasRef} className="hidden" />
    </>
  );
}
