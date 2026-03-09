import type { Slide } from '@/lib/slideshow/types';

// Demo images using placeholder services
const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', // Mountains
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', // Forest
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80', // Nature
  'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80', // Landscape
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80', // Hills
];

const DEMO_TEXTS = [
  'Welcome to Slideshow Creator',
  'Create stunning videos',
  'With beautiful animations',
  'Export to MP4',
  'All in your browser!',
];

const TRANSITIONS: Slide['transition'][] = [
  'fade',
  'slideLeft',
  'zoomIn',
  'flipY',
  'bounce',
];

export function generateDemoSlides(): Slide[] {
  return DEMO_IMAGES.map((imageUrl, index) => ({
    id: `demo-${index}`,
    imageUrl,
    text: DEMO_TEXTS[index],
    textStyle: {
      content: DEMO_TEXTS[index],
      fontSize: 36,
      fontWeight: 'bold' as const,
      color: '#ffffff',
      position: 'bottom' as const,
      animation: { type: 'fadeIn' as const, delay: 0 },
    },
    duration: 3,
    transition: TRANSITIONS[index % TRANSITIONS.length],
    transitionDuration: 800,
  }));
}
