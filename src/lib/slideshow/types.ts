// Slideshow Types and Interfaces

export interface Slide {
  id: string;
  imageUrl: string;
  text: string;
  textStyle: TextStyle;
  duration: number; // in seconds
  transition: TransitionStyle;
  transitionDuration: number; // in milliseconds
  // Image editing
  imageTransform: ImageTransform;
  // Ken Burns effect
  kenBurns: KenBurnsEffect;
  // Overlay effects
  overlayEffects: OverlayEffect[];
  // Background effect
  backgroundEffect: BackgroundEffect | null;
  // Image dimensions (auto-detected)
  imageWidth?: number;
  imageHeight?: number;
  // Use blurred background
  useBlurredBackground: boolean;
}

export interface ImageTransform {
  scale: number; // 1 = 100%, 2 = 200%, etc.
  panX: number; // -100 to 100 (percentage offset)
  panY: number; // -100 to 100 (percentage offset)
  rotation: number; // -180 to 180 degrees
  fit: 'cover' | 'contain' | 'fill';
}

export interface KenBurnsEffect {
  enabled: boolean;
  type: KenBurnsType;
  intensity: number; // 1-10
}

export type KenBurnsType = 
  | 'none'
  | 'zoomIn'
  | 'zoomOut'
  | 'panLeft'
  | 'panRight'
  | 'panUp'
  | 'panDown'
  | 'zoomInPanLeft'
  | 'zoomInPanRight'
  | 'zoomOutPanLeft'
  | 'zoomOutPanRight'
  | 'zoomInPanUp'
  | 'zoomInPanDown'
  | 'zoomOutPanUp'
  | 'zoomOutPanDown';

export interface TextStyle {
  content: string;
  fontSize: number;
  fontWeight: 'normal' | 'bold' | 'light';
  color: string;
  position: 'top' | 'center' | 'bottom';
  animation: TextAnimation;
  // Enhanced text styling
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  backgroundColor?: string;
  backgroundOpacity?: number;
  shadowColor?: string;
  shadowBlur?: number;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
  letterSpacing?: number;
  lineHeight?: number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
}

export interface TextAnimation {
  type: 'none' | 'fadeIn' | 'slideIn' | 'typewriter' | 'bounce' | 'scale' | 'glow' | 'wave';
  delay: number;
  duration?: number;
}

// Text track for timeline
export interface TextTrack {
  id: string;
  slideId: string;
  text: string;
  style: TextStyle;
  startTime: number; // in seconds from beginning of slide
  duration: number; // how long the text shows
  endTime: number; // calculated: startTime + duration
}

export type TransitionStyle = 
  | 'fade'
  | 'slideLeft'
  | 'slideRight'
  | 'slideUp'
  | 'slideDown'
  | 'zoomIn'
  | 'zoomOut'
  | 'flipX'
  | 'flipY'
  | 'rotate'
  | 'bounce'
  | 'pulse'
  | 'swing'
  | 'rubberBand'
  | 'jello'
  | 'heartBeat'
  | 'wipeLeft'
  | 'wipeRight'
  | 'wipeUp'
  | 'wipeDown'
  | 'dissolve';

export interface AnimationConfig {
  name: string;
  label: string;
  description: string;
  category: 'basic' | 'transform' | '3d' | 'attention' | 'wipe';
  preview: string;
}

export type AspectRatio = '16:9' | '9:16' | '1:1' | '4:3';

export interface ExportSettings {
  resolution: '480p' | '720p' | '1080p' | '4k';
  quality: 'low' | 'medium' | 'high';
  aspectRatio: AspectRatio;
  fps: number;
}

export interface ExportProgress {
  stage: 'preparing' | 'rendering' | 'encoding' | 'finalizing' | 'complete' | 'error';
  progress: number; // 0-100
  currentSlide: number;
  totalSlides: number;
  message: string;
}

// Template System
export interface SlideshowTemplate {
  id: string;
  name: string;
  description: string;
  aspectRatio: AspectRatio;
  thumbnail: string;
  category: 'modern' | 'classic' | 'creative' | 'minimal' | 'cinematic';
  defaultTransitions: TransitionStyle[];
  defaultKenBurns: KenBurnsType;
  defaultDuration: number;
  textStyles: Partial<TextStyle>;
  backgroundColor: string;
}

// Audio System
export interface AudioTrack {
  id: string;
  name: string;
  artist?: string;
  duration: number; // in seconds
  url: string; // URL or base64 data
  thumbnail?: string;
  category: 'upbeat' | 'calm' | 'cinematic' | 'acoustic' | 'electronic' | 'corporate';
  isPremium: boolean;
}

export interface AudioSettings {
  enabled: boolean;
  track: AudioTrack | null;
  volume: number; // 0-1
  loop: boolean;
  fadeIn: boolean;
  fadeOut: boolean;
}

export const RESOLUTION_CONFIG = {
  '480p': { width: 854, height: 480 },
  '720p': { width: 1280, height: 720 },
  '1080p': { width: 1920, height: 1080 },
  '4k': { width: 3840, height: 2160 },
} as const;

export const ASPECT_RATIOS: Record<AspectRatio, { ratio: number; label: string; icon: string }> = {
  '16:9': { ratio: 16 / 9, label: 'Landscape (YouTube)', icon: '📺' },
  '9:16': { ratio: 9 / 16, label: 'Portrait (TikTok/Reels)', icon: '📱' },
  '1:1': { ratio: 1, label: 'Square (Instagram)', icon: '⬜' },
  '4:3': { ratio: 4 / 3, label: 'Standard', icon: '🖥️' },
};

export const ANIMATION_STYLES: AnimationConfig[] = [
  // Basic transitions
  {
    name: 'fade',
    label: 'Fade',
    description: 'Smooth crossfade between slides',
    category: 'basic',
    preview: 'animate-fade',
  },
  {
    name: 'dissolve',
    label: 'Dissolve',
    description: 'Gradual dissolve transition',
    category: 'basic',
    preview: 'animate-dissolve',
  },
  {
    name: 'slideLeft',
    label: 'Slide Left',
    description: 'Slide in from right to left',
    category: 'basic',
    preview: 'animate-slide-left',
  },
  {
    name: 'slideRight',
    label: 'Slide Right',
    description: 'Slide in from left to right',
    category: 'basic',
    preview: 'animate-slide-right',
  },
  {
    name: 'slideUp',
    label: 'Slide Up',
    description: 'Slide in from bottom to top',
    category: 'basic',
    preview: 'animate-slide-up',
  },
  {
    name: 'slideDown',
    label: 'Slide Down',
    description: 'Slide in from top to bottom',
    category: 'basic',
    preview: 'animate-slide-down',
  },
  // Wipe transitions
  {
    name: 'wipeLeft',
    label: 'Wipe Left',
    description: 'Wipe transition to the left',
    category: 'wipe',
    preview: 'animate-wipe-left',
  },
  {
    name: 'wipeRight',
    label: 'Wipe Right',
    description: 'Wipe transition to the right',
    category: 'wipe',
    preview: 'animate-wipe-right',
  },
  {
    name: 'wipeUp',
    label: 'Wipe Up',
    description: 'Wipe transition upward',
    category: 'wipe',
    preview: 'animate-wipe-up',
  },
  {
    name: 'wipeDown',
    label: 'Wipe Down',
    description: 'Wipe transition downward',
    category: 'wipe',
    preview: 'animate-wipe-down',
  },
  // Transform effects
  {
    name: 'zoomIn',
    label: 'Zoom In',
    description: 'Zoom in effect from small to normal',
    category: 'transform',
    preview: 'animate-zoom-in',
  },
  {
    name: 'zoomOut',
    label: 'Zoom Out',
    description: 'Zoom out effect from large to normal',
    category: 'transform',
    preview: 'animate-zoom-out',
  },
  {
    name: 'rotate',
    label: 'Rotate',
    description: '360-degree rotation transition',
    category: 'transform',
    preview: 'animate-rotate',
  },
  {
    name: 'pulse',
    label: 'Pulse',
    description: 'Pulsing scale effect',
    category: 'transform',
    preview: 'animate-pulse',
  },
  // 3D effects
  {
    name: 'flipX',
    label: 'Flip X',
    description: '3D flip around X axis',
    category: '3d',
    preview: 'animate-flip-x',
  },
  {
    name: 'flipY',
    label: 'Flip Y',
    description: '3D flip around Y axis',
    category: '3d',
    preview: 'animate-flip-y',
  },
  // Attention seekers
  {
    name: 'bounce',
    label: 'Bounce',
    description: 'Bouncing entrance effect',
    category: 'attention',
    preview: 'animate-bounce-in',
  },
  {
    name: 'swing',
    label: 'Swing',
    description: 'Swinging motion effect',
    category: 'attention',
    preview: 'animate-swing',
  },
  {
    name: 'rubberBand',
    label: 'Rubber Band',
    description: 'Elastic rubber band effect',
    category: 'attention',
    preview: 'animate-rubber-band',
  },
  {
    name: 'jello',
    label: 'Jello',
    description: 'Wobbly jello effect',
    category: 'attention',
    preview: 'animate-jello',
  },
  {
    name: 'heartBeat',
    label: 'Heartbeat',
    description: 'Pulsing heartbeat effect',
    category: 'attention',
    preview: 'animate-heart-beat',
  },
];

// Ken Burns Effect Configurations
export const KEN_BURNS_OPTIONS: { type: KenBurnsType; label: string; description: string }[] = [
  { type: 'none', label: 'None', description: 'No animation' },
  { type: 'zoomIn', label: 'Zoom In', description: 'Slow zoom in effect' },
  { type: 'zoomOut', label: 'Zoom Out', description: 'Slow zoom out effect' },
  { type: 'panLeft', label: 'Pan Left', description: 'Pan from right to left' },
  { type: 'panRight', label: 'Pan Right', description: 'Pan from left to right' },
  { type: 'panUp', label: 'Pan Up', description: 'Pan from bottom to top' },
  { type: 'panDown', label: 'Pan Down', description: 'Pan from top to bottom' },
  { type: 'zoomInPanLeft', label: 'Zoom & Pan Left', description: 'Zoom in while panning left' },
  { type: 'zoomInPanRight', label: 'Zoom & Pan Right', description: 'Zoom in while panning right' },
  { type: 'zoomOutPanLeft', label: 'Zoom Out & Pan Left', description: 'Zoom out while panning left' },
  { type: 'zoomOutPanRight', label: 'Zoom Out & Pan Right', description: 'Zoom out while panning right' },
  { type: 'zoomInPanUp', label: 'Zoom & Pan Up', description: 'Zoom in while panning up' },
  { type: 'zoomInPanDown', label: 'Zoom & Pan Down', description: 'Zoom in while panning down' },
];

// Overlay Effect Types
export type OverlayEffectType = 
  // Particles
  | 'snow' | 'rain' | 'sparkles' | 'confetti' | 'bubbles' | 'hearts' | 'stars' | 'fireflies'
  | 'leaves' | 'petals' | 'dust' | 'smoke' | 'fog' | 'clouds'
  // Light effects
  | 'lensFlare' | 'lightRays' | 'bokeh' | 'glitter' | 'shimmer' | 'glow'
  | 'spotlight' | 'ambient' | 'neon' | 'rainbow' | 'aurora'
  // Film effects
  | 'filmGrain' | 'vignette' | 'filmBurn' | 'lightLeak' | 'scratch' | 'flicker'
  | 'oldFilm' | 'vhs' | 'noise' | 'static' | 'scanlines'
  // Creative effects
  | 'glitch' | 'pixelate' | 'morph' | 'distortion' | 'wave' | 'ripple'
  | 'kaleidoscope' | 'mirror' | 'split' | 'blur' | 'motionBlur'
  // Seasonal/Nature
  | 'fireworks' | 'lightning' | 'tornado' | 'splash' | 'ink' | 'paint'
  // Geometric
  | 'circles' | 'squares' | 'triangles' | 'hexagons' | 'lines' | 'dots'
  // Artistic
  | 'watercolor' | 'oilPaint' | 'sketch' | 'comic' | 'popArt' | 'retroWave';

export interface OverlayEffect {
  id: string;
  type: OverlayEffectType;
  intensity: number; // 0-100
  opacity: number; // 0-1
  speed: number; // 1-10
  color?: string;
  size?: number;
  density?: number;
}

// Background Effect Types
export type BackgroundEffectType = 
  | 'none'
  | 'gradientRadial' | 'gradientLinear' | 'gradientMesh' 
  | 'particles' | 'stars' | 'bokeh' | 'waves'
  | 'noise' | 'mesh' | 'geometric' | 'abstract';

export interface BackgroundEffect {
  type: BackgroundEffectType;
  color1: string;
  color2?: string;
  color3?: string;
  opacity: number;
  blur: number;
  animated: boolean;
}

// Overlay Effect Configuration
export interface OverlayEffectConfig {
  type: OverlayEffectType;
  label: string;
  category: 'particles' | 'light' | 'film' | 'creative' | 'geometric' | 'artistic';
  icon: string;
  defaultIntensity: number;
  defaultOpacity: number;
  defaultSpeed: number;
  description: string;
}

// 50 Overlay Effects Configuration
export const OVERLAY_EFFECTS: OverlayEffectConfig[] = [
  // Particles (16)
  { type: 'snow', label: 'Snow', category: 'particles', icon: '❄️', defaultIntensity: 50, defaultOpacity: 0.8, defaultSpeed: 3, description: 'Falling snowflakes' },
  { type: 'rain', label: 'Rain', category: 'particles', icon: '🌧️', defaultIntensity: 60, defaultOpacity: 0.7, defaultSpeed: 5, description: 'Rain drops falling' },
  { type: 'sparkles', label: 'Sparkles', category: 'particles', icon: '✨', defaultIntensity: 40, defaultOpacity: 0.9, defaultSpeed: 2, description: 'Twinkling sparkles' },
  { type: 'confetti', label: 'Confetti', category: 'particles', icon: '🎊', defaultIntensity: 70, defaultOpacity: 0.9, defaultSpeed: 4, description: 'Falling confetti' },
  { type: 'bubbles', label: 'Bubbles', category: 'particles', icon: '🫧', defaultIntensity: 50, defaultOpacity: 0.7, defaultSpeed: 2, description: 'Floating bubbles' },
  { type: 'hearts', label: 'Hearts', category: 'particles', icon: '💕', defaultIntensity: 40, defaultOpacity: 0.8, defaultSpeed: 3, description: 'Floating hearts' },
  { type: 'stars', label: 'Stars', category: 'particles', icon: '⭐', defaultIntensity: 50, defaultOpacity: 0.9, defaultSpeed: 2, description: 'Twinkling stars' },
  { type: 'fireflies', label: 'Fireflies', category: 'particles', icon: '🔥', defaultIntensity: 30, defaultOpacity: 0.8, defaultSpeed: 1, description: 'Glowing fireflies' },
  { type: 'leaves', label: 'Leaves', category: 'particles', icon: '🍂', defaultIntensity: 50, defaultOpacity: 0.8, defaultSpeed: 3, description: 'Falling leaves' },
  { type: 'petals', label: 'Petals', category: 'particles', icon: '🌸', defaultIntensity: 40, defaultOpacity: 0.8, defaultSpeed: 2, description: 'Falling flower petals' },
  { type: 'dust', label: 'Dust', category: 'particles', icon: '💨', defaultIntensity: 30, defaultOpacity: 0.5, defaultSpeed: 1, description: 'Floating dust particles' },
  { type: 'smoke', label: 'Smoke', category: 'particles', icon: '🌫️', defaultIntensity: 40, defaultOpacity: 0.4, defaultSpeed: 1, description: 'Rising smoke' },
  { type: 'fog', label: 'Fog', category: 'particles', icon: '🌫️', defaultIntensity: 50, defaultOpacity: 0.3, defaultSpeed: 1, description: 'Drifting fog' },
  { type: 'clouds', label: 'Clouds', category: 'particles', icon: '☁️', defaultIntensity: 40, defaultOpacity: 0.5, defaultSpeed: 1, description: 'Drifting clouds' },
  { type: 'fireworks', label: 'Fireworks', category: 'particles', icon: '🎆', defaultIntensity: 60, defaultOpacity: 0.9, defaultSpeed: 3, description: 'Bursting fireworks' },
  { type: 'splash', label: 'Splash', category: 'particles', icon: '💧', defaultIntensity: 50, defaultOpacity: 0.7, defaultSpeed: 4, description: 'Water splashes' },
  
  // Light Effects (10)
  { type: 'lensFlare', label: 'Lens Flare', category: 'light', icon: '🌅', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 2, description: 'Camera lens flare' },
  { type: 'lightRays', label: 'Light Rays', category: 'light', icon: '☀️', defaultIntensity: 60, defaultOpacity: 0.5, defaultSpeed: 1, description: 'God rays effect' },
  { type: 'bokeh', label: 'Bokeh', category: 'light', icon: '🔴', defaultIntensity: 40, defaultOpacity: 0.6, defaultSpeed: 1, description: 'Soft bokeh lights' },
  { type: 'glitter', label: 'Glitter', category: 'light', icon: '💎', defaultIntensity: 50, defaultOpacity: 0.8, defaultSpeed: 3, description: 'Sparkling glitter' },
  { type: 'shimmer', label: 'Shimmer', category: 'light', icon: '✨', defaultIntensity: 40, defaultOpacity: 0.7, defaultSpeed: 2, description: 'Shimmering light' },
  { type: 'glow', label: 'Glow', category: 'light', icon: '💡', defaultIntensity: 50, defaultOpacity: 0.5, defaultSpeed: 1, description: 'Soft glow effect' },
  { type: 'spotlight', label: 'Spotlight', category: 'light', icon: '🔦', defaultIntensity: 60, defaultOpacity: 0.4, defaultSpeed: 2, description: 'Moving spotlight' },
  { type: 'neon', label: 'Neon', category: 'light', icon: '💜', defaultIntensity: 70, defaultOpacity: 0.8, defaultSpeed: 2, description: 'Neon glow effect' },
  { type: 'rainbow', label: 'Rainbow', category: 'light', icon: '🌈', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 1, description: 'Rainbow overlay' },
  { type: 'aurora', label: 'Aurora', category: 'light', icon: '🌌', defaultIntensity: 60, defaultOpacity: 0.5, defaultSpeed: 1, description: 'Northern lights' },
  
  // Film Effects (10)
  { type: 'filmGrain', label: 'Film Grain', category: 'film', icon: '🎬', defaultIntensity: 30, defaultOpacity: 0.5, defaultSpeed: 1, description: 'Classic film grain' },
  { type: 'vignette', label: 'Vignette', category: 'film', icon: '⭕', defaultIntensity: 50, defaultOpacity: 0.7, defaultSpeed: 1, description: 'Dark edges vignette' },
  { type: 'filmBurn', label: 'Film Burn', category: 'film', icon: '🔥', defaultIntensity: 40, defaultOpacity: 0.6, defaultSpeed: 2, description: 'Film burn transition' },
  { type: 'lightLeak', label: 'Light Leak', category: 'film', icon: '🌅', defaultIntensity: 50, defaultOpacity: 0.5, defaultSpeed: 2, description: 'Light leak effect' },
  { type: 'scratch', label: 'Scratch', category: 'film', icon: '📜', defaultIntensity: 30, defaultOpacity: 0.4, defaultSpeed: 3, description: 'Film scratches' },
  { type: 'flicker', label: 'Flicker', category: 'film', icon: '💡', defaultIntensity: 20, defaultOpacity: 0.3, defaultSpeed: 5, description: 'Light flickering' },
  { type: 'oldFilm', label: 'Old Film', category: 'film', icon: '🎞️', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 2, description: 'Vintage film look' },
  { type: 'vhs', label: 'VHS', category: 'film', icon: '📹', defaultIntensity: 60, defaultOpacity: 0.7, defaultSpeed: 1, description: 'VHS tape effect' },
  { type: 'noise', label: 'Noise', category: 'film', icon: '📺', defaultIntensity: 30, defaultOpacity: 0.4, defaultSpeed: 1, description: 'Static noise' },
  { type: 'scanlines', label: 'Scanlines', category: 'film', icon: '📺', defaultIntensity: 40, defaultOpacity: 0.3, defaultSpeed: 1, description: 'CRT scanlines' },
  
  // Creative Effects (10)
  { type: 'glitch', label: 'Glitch', category: 'creative', icon: '📺', defaultIntensity: 50, defaultOpacity: 0.8, defaultSpeed: 4, description: 'Digital glitch' },
  { type: 'pixelate', label: 'Pixelate', category: 'creative', icon: '🔲', defaultIntensity: 40, defaultOpacity: 0.6, defaultSpeed: 1, description: 'Pixelation effect' },
  { type: 'morph', label: 'Morph', category: 'creative', icon: '🔄', defaultIntensity: 50, defaultOpacity: 0.7, defaultSpeed: 2, description: 'Morphing effect' },
  { type: 'distortion', label: 'Distortion', category: 'creative', icon: '〰️', defaultIntensity: 40, defaultOpacity: 0.6, defaultSpeed: 3, description: 'Wave distortion' },
  { type: 'wave', label: 'Wave', category: 'creative', icon: '🌊', defaultIntensity: 50, defaultOpacity: 0.5, defaultSpeed: 2, description: 'Wave effect' },
  { type: 'ripple', label: 'Ripple', category: 'creative', icon: '💧', defaultIntensity: 40, defaultOpacity: 0.6, defaultSpeed: 3, description: 'Water ripple' },
  { type: 'kaleidoscope', label: 'Kaleidoscope', category: 'creative', icon: '🔷', defaultIntensity: 60, defaultOpacity: 0.5, defaultSpeed: 2, description: 'Kaleidoscope pattern' },
  { type: 'mirror', label: 'Mirror', category: 'creative', icon: '🪞', defaultIntensity: 50, defaultOpacity: 0.7, defaultSpeed: 1, description: 'Mirror reflection' },
  { type: 'split', label: 'Split', category: 'creative', icon: '↔️', defaultIntensity: 50, defaultOpacity: 0.8, defaultSpeed: 1, description: 'Split screen' },
  { type: 'motionBlur', label: 'Motion Blur', category: 'creative', icon: '💨', defaultIntensity: 40, defaultOpacity: 0.5, defaultSpeed: 2, description: 'Motion blur trail' },
  
  // Geometric (6)
  { type: 'circles', label: 'Circles', category: 'geometric', icon: '⭕', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 2, description: 'Floating circles' },
  { type: 'squares', label: 'Squares', category: 'geometric', icon: '⬜', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 2, description: 'Floating squares' },
  { type: 'triangles', label: 'Triangles', category: 'geometric', icon: '🔺', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 2, description: 'Floating triangles' },
  { type: 'hexagons', label: 'Hexagons', category: 'geometric', icon: '⬡', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 2, description: 'Floating hexagons' },
  { type: 'lines', label: 'Lines', category: 'geometric', icon: '📏', defaultIntensity: 40, defaultOpacity: 0.5, defaultSpeed: 3, description: 'Moving lines' },
  { type: 'dots', label: 'Dots', category: 'geometric', icon: '⚫', defaultIntensity: 50, defaultOpacity: 0.7, defaultSpeed: 2, description: 'Animated dots' },
  
  // Artistic (6)
  { type: 'watercolor', label: 'Watercolor', category: 'artistic', icon: '🎨', defaultIntensity: 50, defaultOpacity: 0.4, defaultSpeed: 1, description: 'Watercolor texture' },
  { type: 'oilPaint', label: 'Oil Paint', category: 'artistic', icon: '🖼️', defaultIntensity: 60, defaultOpacity: 0.5, defaultSpeed: 1, description: 'Oil painting effect' },
  { type: 'sketch', label: 'Sketch', category: 'artistic', icon: '✏️', defaultIntensity: 50, defaultOpacity: 0.6, defaultSpeed: 1, description: 'Sketch effect' },
  { type: 'comic', label: 'Comic', category: 'artistic', icon: '💬', defaultIntensity: 60, defaultOpacity: 0.7, defaultSpeed: 1, description: 'Comic book style' },
  { type: 'popArt', label: 'Pop Art', category: 'artistic', icon: '🎨', defaultIntensity: 70, defaultOpacity: 0.6, defaultSpeed: 1, description: 'Pop art style' },
  { type: 'retroWave', label: 'Retro Wave', category: 'artistic', icon: '🌅', defaultIntensity: 60, defaultOpacity: 0.7, defaultSpeed: 2, description: 'Synthwave style' },
];

// Background Effect Configuration
export interface BackgroundEffectConfig {
  type: BackgroundEffectType;
  label: string;
  icon: string;
  description: string;
}

export const BACKGROUND_EFFECTS: BackgroundEffectConfig[] = [
  { type: 'none', label: 'None', icon: '⬜', description: 'No background effect' },
  { type: 'gradientRadial', label: 'Radial Gradient', icon: '🎯', description: 'Radial color gradient' },
  { type: 'gradientLinear', label: 'Linear Gradient', icon: '📏', description: 'Linear color gradient' },
  { type: 'gradientMesh', label: 'Mesh Gradient', icon: '🎨', description: 'Mesh gradient colors' },
  { type: 'particles', label: 'Particles', icon: '✨', description: 'Floating particles' },
  { type: 'stars', label: 'Stars', icon: '⭐', description: 'Starfield background' },
  { type: 'bokeh', label: 'Bokeh', icon: '🔴', description: 'Soft bokeh lights' },
  { type: 'waves', label: 'Waves', icon: '🌊', description: 'Animated waves' },
  { type: 'noise', label: 'Noise', icon: '📺', description: 'Noise texture' },
  { type: 'mesh', label: 'Mesh', icon: '🔲', description: 'Geometric mesh' },
  { type: 'geometric', label: 'Geometric', icon: '🔷', description: 'Geometric shapes' },
  { type: 'abstract', label: 'Abstract', icon: '🎭', description: 'Abstract patterns' },
];
