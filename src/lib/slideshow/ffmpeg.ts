import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import type { ExportSettings, ExportProgress, Slide, RESOLUTION_CONFIG } from './types';

let ffmpeg: FFmpeg | null = null;

export const loadFFmpeg = async (
  onProgress?: (progress: number) => void
): Promise<FFmpeg> => {
  if (ffmpeg && ffmpeg.loaded) {
    return ffmpeg;
  }
  
  ffmpeg = new FFmpeg();
  
  ffmpeg.on('progress', ({ progress }) => {
    onProgress?.(Math.round(progress * 100));
  });
  
  const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';
  
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
  });
  
  return ffmpeg;
};

export const getResolution = (settings: ExportSettings): { width: number; height: number } => {
  const configs = {
    '480p': { width: 854, height: 480 },
    '720p': { width: 1280, height: 720 },
    '1080p': { width: 1920, height: 1080 },
    '4k': { width: 3840, height: 2160 },
  };
  
  const aspectRatios: Record<string, number> = {
    '16:9': 16 / 9,
    '9:16': 9 / 16,
    '1:1': 1,
    '4:3': 4 / 3,
  };
  
  const base = configs[settings.resolution];
  const aspectRatio = aspectRatios[settings.aspectRatio];
  
  if (settings.aspectRatio === '16:9') {
    return base;
  } else if (settings.aspectRatio === '9:16') {
    return { width: base.height, height: Math.round(base.height * 16 / 9) };
  } else if (settings.aspectRatio === '1:1') {
    const size = Math.min(base.width, base.height);
    return { width: size, height: size };
  } else if (settings.aspectRatio === '4:3') {
    return { width: base.width, height: Math.round(base.width * 3 / 4) };
  }
  
  return base;
};

export const getQualitySettings = (quality: 'low' | 'medium' | 'high'): string => {
  switch (quality) {
    case 'low':
      return '-crf 28 -preset fast';
    case 'medium':
      return '-crf 23 -preset medium';
    case 'high':
      return '-crf 18 -preset slow';
    default:
      return '-crf 23 -preset medium';
  }
};

interface RenderFrameOptions {
  slide: Slide;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  progress: number; // 0-1 for animation progress
}

export const renderSlideToCanvas = async (
  options: RenderFrameOptions
): Promise<void> => {
  const { slide, canvas, ctx, width, height, progress } = options;
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height);
  
  // Load image
  const img = new Image();
  img.crossOrigin = 'anonymous';
  
  await new Promise<void>((resolve) => {
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = slide.imageUrl;
  });
  
  // Calculate image positioning (cover)
  const imgAspect = img.width / img.height;
  const canvasAspect = width / height;
  
  let drawWidth, drawHeight, drawX, drawY;
  
  if (imgAspect > canvasAspect) {
    drawHeight = height;
    drawWidth = height * imgAspect;
    drawX = (width - drawWidth) / 2;
    drawY = 0;
  } else {
    drawWidth = width;
    drawHeight = width / imgAspect;
    drawX = 0;
    drawY = (height - drawHeight) / 2;
  }
  
  // Apply transition animation
  ctx.save();
  
  applyTransition(ctx, slide.transition, progress, width, height);
  
  // Draw image
  ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  
  // Draw text overlay
  if (slide.text) {
    drawTextOverlay(ctx, slide, width, height, progress);
  }
  
  ctx.restore();
};

const applyTransition = (
  ctx: CanvasRenderingContext2D,
  transition: string,
  progress: number,
  width: number,
  height: number
): void => {
  const easeProgress = easeInOutCubic(progress);
  
  switch (transition) {
    case 'fade':
      ctx.globalAlpha = easeProgress;
      break;
      
    case 'slideLeft':
      ctx.translate(width * (1 - easeProgress), 0);
      break;
      
    case 'slideRight':
      ctx.translate(-width * (1 - easeProgress), 0);
      break;
      
    case 'slideUp':
      ctx.translate(0, height * (1 - easeProgress));
      break;
      
    case 'slideDown':
      ctx.translate(0, -height * (1 - easeProgress));
      break;
      
    case 'zoomIn':
      const scaleIn = 0.5 + 0.5 * easeProgress;
      ctx.translate(width / 2, height / 2);
      ctx.scale(scaleIn, scaleIn);
      ctx.translate(-width / 2, -height / 2);
      ctx.globalAlpha = easeProgress;
      break;
      
    case 'zoomOut':
      const scaleOut = 1.5 - 0.5 * easeProgress;
      ctx.translate(width / 2, height / 2);
      ctx.scale(scaleOut, scaleOut);
      ctx.translate(-width / 2, -height / 2);
      ctx.globalAlpha = easeProgress;
      break;
      
    case 'flipX':
      const scaleX = Math.abs(Math.cos(progress * Math.PI));
      ctx.translate(width / 2, height / 2);
      ctx.scale(scaleX, 1);
      ctx.translate(-width / 2, -height / 2);
      break;
      
    case 'flipY':
      const scaleY = Math.abs(Math.cos(progress * Math.PI));
      ctx.translate(width / 2, height / 2);
      ctx.scale(1, scaleY);
      ctx.translate(-width / 2, -height / 2);
      break;
      
    case 'rotate':
      ctx.translate(width / 2, height / 2);
      ctx.rotate(progress * Math.PI * 2);
      ctx.translate(-width / 2, -height / 2);
      ctx.globalAlpha = easeProgress;
      break;
      
    case 'bounce':
      const bounceY = bounceEasing(progress);
      ctx.translate(0, -height * 0.3 * (1 - bounceY));
      break;
      
    case 'pulse':
      const pulseScale = 1 + 0.1 * Math.sin(progress * Math.PI * 2);
      ctx.translate(width / 2, height / 2);
      ctx.scale(pulseScale, pulseScale);
      ctx.translate(-width / 2, -height / 2);
      break;
      
    case 'swing':
      const swingAngle = Math.sin(progress * Math.PI * 3) * (1 - progress) * 0.2;
      ctx.translate(width / 2, height / 2);
      ctx.rotate(swingAngle);
      ctx.translate(-width / 2, -height / 2);
      break;
      
    case 'rubberBand':
      const rubberScale = rubberBandEasing(progress);
      ctx.translate(width / 2, height / 2);
      ctx.scale(rubberScale.x, rubberScale.y);
      ctx.translate(-width / 2, -height / 2);
      break;
      
    case 'jello':
      const jelloSkew = jelloEasing(progress);
      ctx.translate(width / 2, height / 2);
      ctx.transform(1, jelloSkew.y, jelloSkew.x, 1, 0, 0);
      ctx.translate(-width / 2, -height / 2);
      break;
      
    case 'heartBeat':
      const heartScale = heartBeatEasing(progress);
      ctx.translate(width / 2, height / 2);
      ctx.scale(heartScale, heartScale);
      ctx.translate(-width / 2, -height / 2);
      break;
      
    default:
      ctx.globalAlpha = easeProgress;
  }
};

const drawTextOverlay = (
  ctx: CanvasRenderingContext2D,
  slide: Slide,
  width: number,
  height: number,
  progress: number
): void => {
  const fontSize = Math.round((slide.textStyle.fontSize / 100) * height);
  ctx.font = `${slide.textStyle.fontWeight} ${fontSize}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = slide.textStyle.color;
  
  // Text shadow for better visibility
  ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
  ctx.shadowBlur = fontSize / 4;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  
  let y: number;
  switch (slide.textStyle.position) {
    case 'top':
      y = height * 0.15;
      break;
    case 'center':
      y = height / 2;
      break;
    case 'bottom':
    default:
      y = height * 0.85;
  }
  
  // Apply text animation
  let textOpacity = 1;
  let textOffset = 0;
  
  if (progress < 0.3) {
    const textProgress = progress / 0.3;
    switch (slide.textStyle.animation.type) {
      case 'fadeIn':
        textOpacity = easeInOutCubic(textProgress);
        break;
      case 'slideIn':
        textOpacity = easeInOutCubic(textProgress);
        textOffset = (1 - textProgress) * 50;
        break;
      case 'bounce':
        textOffset = (1 - bounceEasing(textProgress)) * 50;
        break;
      case 'typewriter':
        // Handled separately
        break;
    }
  }
  
  ctx.globalAlpha = textOpacity;
  
  if (slide.textStyle.animation.type === 'typewriter') {
    const fullText = slide.text;
    const charCount = Math.floor(progress * fullText.length * 3);
    const displayText = fullText.substring(0, Math.min(charCount, fullText.length));
    ctx.fillText(displayText, width / 2, y + textOffset);
  } else {
    ctx.fillText(slide.text, width / 2, y + textOffset);
  }
  
  // Reset shadow
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
};

// Easing functions
const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const bounceEasing = (t: number): number => {
  const n1 = 7.5625;
  const d1 = 2.75;
  
  if (t < 1 / d1) {
    return n1 * t * t;
  } else if (t < 2 / d1) {
    return n1 * (t -= 1.5 / d1) * t + 0.75;
  } else if (t < 2.5 / d1) {
    return n1 * (t -= 2.25 / d1) * t + 0.9375;
  } else {
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  }
};

const rubberBandEasing = (t: number): { x: number; y: number } => {
  const c = 0.9;
  if (t < 0.3) {
    const p = t / 0.3;
    return { x: 1 + 0.25 * p, y: 1 - 0.25 * p };
  } else if (t < 0.6) {
    const p = (t - 0.3) / 0.3;
    return { x: 1.25 - 0.5 * p, y: 0.75 + 0.5 * p };
  } else {
    const p = (t - 0.6) / 0.4;
    return { x: 0.75 + 0.25 * p, y: 1.25 - 0.25 * p };
  }
};

const jelloEasing = (t: number): { x: number; y: number } => {
  if (t < 0.2) return { x: 0, y: 0 };
  const p = (t - 0.2) / 0.8;
  const angle = Math.sin(p * Math.PI * 3) * (1 - p) * 0.1;
  return { x: angle, y: -angle };
};

const heartBeatEasing = (t: number): number => {
  if (t < 0.15) return 1 + t / 0.15 * 0.14;
  if (t < 0.3) return 1.14 - (t - 0.15) / 0.15 * 0.14;
  if (t < 0.45) return 1 + (t - 0.3) / 0.15 * 0.1;
  if (t < 0.6) return 1.1 - (t - 0.45) / 0.15 * 0.1;
  return 1;
};

export const exportVideo = async (
  slides: Slide[],
  settings: ExportSettings,
  onProgress: (progress: ExportProgress) => void
): Promise<Blob> => {
  const { width, height } = getResolution(settings);
  const fps = settings.fps;
  
  onProgress({
    stage: 'preparing',
    progress: 0,
    currentSlide: 0,
    totalSlides: slides.length,
    message: 'Initializing FFmpeg...',
  });
  
  // Load FFmpeg
  const ffmpegInstance = await loadFFmpeg((p) => {
    onProgress({
      stage: 'encoding',
      progress: p,
      currentSlide: slides.length,
      totalSlides: slides.length,
      message: 'Encoding video...',
    });
  });
  
  // Create canvas for rendering
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  
  // Render frames
  const frames: Uint8Array[] = [];
  let frameIndex = 0;
  const totalFrames = slides.reduce((acc, slide) => {
    return acc + Math.round(slide.duration * fps);
  }, 0);
  
  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    const slideFrames = Math.round(slide.duration * fps);
    const transitionFrames = Math.round((slide.transitionDuration / 1000) * fps);
    
    for (let j = 0; j < slideFrames; j++) {
      const progress = j < transitionFrames ? j / transitionFrames : 1;
      
      await renderSlideToCanvas({
        slide,
        canvas,
        ctx,
        width,
        height,
        progress,
      });
      
      // Convert to PNG and add to frames
      const dataUrl = canvas.toDataURL('image/png');
      const base64 = dataUrl.split(',')[1];
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let k = 0; k < binary.length; k++) {
        bytes[k] = binary.charCodeAt(k);
      }
      frames.push(bytes);
      
      frameIndex++;
      onProgress({
        stage: 'rendering',
        progress: Math.round((frameIndex / totalFrames) * 100),
        currentSlide: i + 1,
        totalSlides: slides.length,
        message: `Rendering slide ${i + 1} of ${slides.length}...`,
      });
    }
  }
  
  onProgress({
    stage: 'encoding',
    progress: 0,
    currentSlide: slides.length,
    totalSlides: slides.length,
    message: 'Encoding video...',
  });
  
  // Write frames to FFmpeg virtual filesystem
  for (let i = 0; i < frames.length; i++) {
    const fileName = `frame${i.toString().padStart(6, '0')}.png`;
    await ffmpegInstance.writeFile(fileName, frames[i]);
  }
  
  // Encode video
  const qualityOpts = getQualitySettings(settings.quality);
  await ffmpegInstance.exec([
    '-framerate', fps.toString(),
    '-i', 'frame%06d.png',
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    ...qualityOpts.split(' '),
    '-movflags', '+faststart',
    'output.mp4',
  ]);
  
  // Read output
  const data = await ffmpegInstance.readFile('output.mp4');
  
  // Cleanup
  for (let i = 0; i < frames.length; i++) {
    const fileName = `frame${i.toString().padStart(6, '0')}.png`;
    await ffmpegInstance.deleteFile(fileName);
  }
  await ffmpegInstance.deleteFile('output.mp4');
  
  onProgress({
    stage: 'complete',
    progress: 100,
    currentSlide: slides.length,
    totalSlides: slides.length,
    message: 'Export complete!',
  });
  
  return new Blob([data], { type: 'video/mp4' });
};
