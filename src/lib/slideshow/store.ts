import { create } from 'zustand';
import type { 
  Slide, 
  ExportSettings, 
  ExportProgress, 
  AspectRatio,
  AudioSettings,
  AudioTrack,
  SlideshowTemplate,
  ImageTransform,
  KenBurnsEffect,
  TransitionStyle,
  OverlayEffect,
  BackgroundEffect 
} from './types';

interface SlideshowState {
  // Slides
  slides: Slide[];
  selectedSlideId: string | null;
  
  // Preview
  isPlaying: boolean;
  currentPreviewIndex: number;
  
  // Export
  exportSettings: ExportSettings;
  exportProgress: ExportProgress | null;
  isExporting: boolean;
  videoBlob: Blob | null;
  
  // Template & Aspect Ratio
  selectedTemplate: SlideshowTemplate | null;
  aspectRatio: AspectRatio;
  
  // Audio
  audioSettings: AudioSettings;
  
  // Actions
  addSlide: (slide: Omit<Slide, 'id'>) => void;
  removeSlide: (id: string) => void;
  updateSlide: (id: string, updates: Partial<Slide>) => void;
  reorderSlides: (fromIndex: number, toIndex: number) => void;
  selectSlide: (id: string | null) => void;
  duplicateSlide: (id: string) => void;
  setSlideTransition: (id: string, transition: TransitionStyle) => void;
  
  // Image editing actions
  updateImageTransform: (id: string, transform: Partial<ImageTransform>) => void;
  updateKenBurns: (id: string, kenBurns: Partial<KenBurnsEffect>) => void;
  
  // Effects actions
  addOverlayEffect: (slideId: string, effect: OverlayEffect) => void;
  removeOverlayEffect: (slideId: string, effectId: string) => void;
  updateOverlayEffect: (slideId: string, effectId: string, updates: Partial<OverlayEffect>) => void;
  setBackgroundEffect: (slideId: string, effect: BackgroundEffect | null) => void;
  toggleBlurredBackground: (slideId: string, enabled: boolean) => void;
  
  // Apply to all slides
  applyToAllSlides: (updates: Partial<Slide>) => void;
  setImageDimensions: (id: string, width: number, height: number) => void;
  
  // Preview actions
  play: () => void;
  pause: () => void;
  nextSlide: () => void;
  previousSlide: () => void;
  setCurrentPreviewIndex: (index: number) => void;
  
  // Export actions
  setExportSettings: (settings: Partial<ExportSettings>) => void;
  setExportProgress: (progress: ExportProgress | null) => void;
  setIsExporting: (isExporting: boolean) => void;
  setVideoBlob: (blob: Blob | null) => void;
  
  // Template & Aspect Ratio actions
  setAspectRatio: (ratio: AspectRatio) => void;
  applyTemplate: (template: SlideshowTemplate) => void;
  
  // Audio actions
  setAudioTrack: (track: AudioTrack | null) => void;
  setAudioSettings: (settings: Partial<AudioSettings>) => void;
  toggleAudio: () => void;
  
  // Reset
  reset: () => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

const defaultTextStyle = {
  content: '',
  fontSize: 32,
  fontWeight: 'bold' as const,
  color: '#ffffff',
  position: 'bottom' as const,
  animation: { type: 'fadeIn' as const, delay: 0 },
};

const defaultImageTransform: ImageTransform = {
  scale: 1,
  panX: 0,
  panY: 0,
  rotation: 0,
  fit: 'cover',
};

const defaultKenBurns: KenBurnsEffect = {
  enabled: false,
  type: 'none',
  intensity: 5,
};

const defaultAudioSettings: AudioSettings = {
  enabled: false,
  track: null,
  volume: 0.7,
  loop: true,
  fadeIn: true,
  fadeOut: true,
};

const defaultBackgroundEffect: BackgroundEffect = {
  type: 'none',
  color1: '#000000',
  color2: '#1a1a2e',
  opacity: 1,
  blur: 20,
  animated: false,
};

// Intelligent image fit detection based on image and container aspect ratios
export const detectOptimalImageFit = (
  imageWidth: number,
  imageHeight: number,
  containerRatio: AspectRatio
): { fit: 'cover' | 'contain'; scale: number; panX: number; panY: number } => {
  const imageRatio = imageWidth / imageHeight;
  
  const containerRatios: Record<AspectRatio, number> = {
    '16:9': 16 / 9,
    '9:16': 9 / 16,
    '1:1': 1,
    '4:3': 4 / 3,
  };
  
  const targetRatio = containerRatios[containerRatio];
  
  // If image is significantly different from target ratio, use cover with slight zoom
  const ratioDiff = Math.abs(imageRatio - targetRatio) / targetRatio;
  
  if (ratioDiff > 0.3) {
    // Image aspect ratio is quite different - use cover with zoom
    return {
      fit: 'cover',
      scale: 1.1,
      panX: 0,
      panY: 0,
    };
  }
  
  // Image aspect ratio is similar - standard cover
  return {
    fit: 'cover',
    scale: 1,
    panX: 0,
    panY: 0,
  };
};

export const useSlideshowStore = create<SlideshowState>((set, get) => ({
  // Initial state
  slides: [],
  selectedSlideId: null,
  isPlaying: false,
  currentPreviewIndex: 0,
  exportSettings: {
    resolution: '1080p',
    quality: 'high',
    aspectRatio: '16:9',
    fps: 30,
  },
  exportProgress: null,
  isExporting: false,
  videoBlob: null,
  selectedTemplate: null,
  aspectRatio: '16:9',
  audioSettings: defaultAudioSettings,
  
  // Slide actions
  addSlide: (slideData) => {
    const slide: Slide = {
      id: generateId(),
      imageUrl: slideData.imageUrl,
      text: slideData.text || '',
      textStyle: slideData.textStyle || { ...defaultTextStyle, content: slideData.text || '' },
      duration: slideData.duration || 3,
      transition: slideData.transition || 'fade',
      transitionDuration: slideData.transitionDuration || 500,
      imageTransform: slideData.imageTransform || { ...defaultImageTransform },
      kenBurns: slideData.kenBurns || { ...defaultKenBurns },
      overlayEffects: slideData.overlayEffects || [],
      backgroundEffect: slideData.backgroundEffect || null,
      imageWidth: slideData.imageWidth,
      imageHeight: slideData.imageHeight,
      useBlurredBackground: slideData.useBlurredBackground ?? true,
    };
    set((state) => ({
      slides: [...state.slides, slide],
      selectedSlideId: slide.id,
    }));
  },
  
  removeSlide: (id) => {
    set((state) => {
      const newSlides = state.slides.filter((s) => s.id !== id);
      const newSelectedId = state.selectedSlideId === id 
        ? (newSlides.length > 0 ? newSlides[0].id : null)
        : state.selectedSlideId;
      return {
        slides: newSlides,
        selectedSlideId: newSelectedId,
        currentPreviewIndex: Math.min(state.currentPreviewIndex, Math.max(0, newSlides.length - 1)),
      };
    });
  },
  
  updateSlide: (id, updates) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === id ? { ...slide, ...updates } : slide
      ),
    }));
  },
  
  reorderSlides: (fromIndex, toIndex) => {
    set((state) => {
      const newSlides = [...state.slides];
      const [removed] = newSlides.splice(fromIndex, 1);
      newSlides.splice(toIndex, 0, removed);
      return { slides: newSlides };
    });
  },
  
  selectSlide: (id) => {
    set({ selectedSlideId: id });
  },
  
  duplicateSlide: (id) => {
    const { slides } = get();
    const slide = slides.find((s) => s.id === id);
    if (slide) {
      const newSlide: Slide = {
        ...slide,
        id: generateId(),
      };
      const index = slides.findIndex((s) => s.id === id);
      const newSlides = [...slides];
      newSlides.splice(index + 1, 0, newSlide);
      set({ slides: newSlides, selectedSlideId: newSlide.id });
    }
  },
  
  setSlideTransition: (id, transition) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === id ? { ...slide, transition } : slide
      ),
    }));
  },
  
  // Image editing actions
  updateImageTransform: (id, transform) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === id 
          ? { ...slide, imageTransform: { ...slide.imageTransform, ...transform } }
          : slide
      ),
    }));
  },
  
  updateKenBurns: (id, kenBurns) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === id 
          ? { ...slide, kenBurns: { ...slide.kenBurns, ...kenBurns } }
          : slide
      ),
    }));
  },
  
  // Effects actions
  addOverlayEffect: (slideId, effect) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === slideId 
          ? { ...slide, overlayEffects: [...(slide.overlayEffects || []), effect] }
          : slide
      ),
    }));
  },
  
  removeOverlayEffect: (slideId, effectId) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === slideId 
          ? { ...slide, overlayEffects: (slide.overlayEffects || []).filter(e => e.id !== effectId) }
          : slide
      ),
    }));
  },
  
  updateOverlayEffect: (slideId, effectId, updates) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === slideId 
          ? { 
              ...slide, 
              overlayEffects: (slide.overlayEffects || []).map(e => 
                e.id === effectId ? { ...e, ...updates } : e
              ) 
            }
          : slide
      ),
    }));
  },
  
  setBackgroundEffect: (slideId, effect) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === slideId 
          ? { ...slide, backgroundEffect: effect }
          : slide
      ),
    }));
  },
  
  toggleBlurredBackground: (slideId, enabled) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === slideId 
          ? { ...slide, useBlurredBackground: enabled }
          : slide
      ),
    }));
  },
  
  // Apply to all slides
  applyToAllSlides: (updates) => {
    set((state) => ({
      slides: state.slides.map(slide => ({ ...slide, ...updates })),
    }));
  },
  
  setImageDimensions: (id, width, height) => {
    set((state) => ({
      slides: state.slides.map((slide) =>
        slide.id === id 
          ? { ...slide, imageWidth: width, imageHeight: height }
          : slide
      ),
    }));
  },
  
  // Preview actions
  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  
  nextSlide: () => {
    set((state) => {
      if (state.slides.length === 0) return state;
      const nextIndex = (state.currentPreviewIndex + 1) % state.slides.length;
      return { currentPreviewIndex: nextIndex };
    });
  },
  
  previousSlide: () => {
    set((state) => {
      if (state.slides.length === 0) return state;
      const prevIndex = state.currentPreviewIndex === 0 
        ? state.slides.length - 1 
        : state.currentPreviewIndex - 1;
      return { currentPreviewIndex: prevIndex };
    });
  },
  
  setCurrentPreviewIndex: (index) => set({ currentPreviewIndex: index }),
  
  // Export actions
  setExportSettings: (settings) => {
    set((state) => ({
      exportSettings: { ...state.exportSettings, ...settings },
    }));
  },
  
  setExportProgress: (progress) => set({ exportProgress: progress }),
  setIsExporting: (isExporting) => set({ isExporting }),
  setVideoBlob: (blob) => set({ videoBlob: blob }),
  
  // Template & Aspect Ratio actions
  setAspectRatio: (ratio) => {
    set((state) => ({
      aspectRatio: ratio,
      exportSettings: { ...state.exportSettings, aspectRatio: ratio },
    }));
  },
  
  applyTemplate: (template) => {
    const { slides } = get();
    set((state) => ({
      selectedTemplate: template,
      aspectRatio: template.aspectRatio,
      exportSettings: { ...state.exportSettings, aspectRatio: template.aspectRatio },
      slides: slides.map((slide, index) => ({
        ...slide,
        transition: template.defaultTransitions[index % template.defaultTransitions.length],
        kenBurns: {
          ...slide.kenBurns,
          type: template.defaultKenBurns,
          enabled: template.defaultKenBurns !== 'none',
        },
        duration: template.defaultDuration,
        textStyle: {
          ...slide.textStyle,
          ...template.textStyles,
        },
      })),
    }));
  },
  
  // Audio actions
  setAudioTrack: (track) => {
    set((state) => ({
      audioSettings: {
        ...state.audioSettings,
        track,
        enabled: track !== null,
      },
    }));
  },
  
  setAudioSettings: (settings) => {
    set((state) => ({
      audioSettings: { ...state.audioSettings, ...settings },
    }));
  },
  
  toggleAudio: () => {
    set((state) => ({
      audioSettings: {
        ...state.audioSettings,
        enabled: !state.audioSettings.enabled,
      },
    }));
  },
  
  // Reset
  reset: () => set({
    slides: [],
    selectedSlideId: null,
    isPlaying: false,
    currentPreviewIndex: 0,
    exportProgress: null,
    isExporting: false,
    videoBlob: null,
    selectedTemplate: null,
    aspectRatio: '16:9',
    audioSettings: defaultAudioSettings,
  }),
}));

export type { Slide };
