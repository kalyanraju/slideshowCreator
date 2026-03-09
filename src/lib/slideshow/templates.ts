import type { SlideshowTemplate, AspectRatio, TransitionStyle, KenBurnsType } from './types';

// Helper to create template IDs
const createTemplate = (
  id: string,
  name: string,
  description: string,
  aspectRatio: AspectRatio,
  category: SlideshowTemplate['category'],
  options: Partial<SlideshowTemplate> = {}
): SlideshowTemplate => ({
  id,
  name,
  description,
  aspectRatio,
  thumbnail: `/templates/${id}.jpg`, // Placeholder
  category,
  defaultTransitions: ['fade'] as TransitionStyle[],
  defaultKenBurns: 'none' as KenBurnsType,
  defaultDuration: 3,
  textStyles: {},
  backgroundColor: '#000000',
  ...options,
});

// 16:9 Landscape Templates (YouTube, Presentations)
export const templates16x9: SlideshowTemplate[] = [
  createTemplate('landscape-cinematic', 'Cinematic Journey', 'Epic cinematic feel with slow zooms and smooth transitions', '16:9', 'cinematic', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 42, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('landscape-modern', 'Modern Minimal', 'Clean and contemporary with subtle animations', '16:9', 'modern', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 36, fontWeight: 'light', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('landscape-corporate', 'Business Professional', 'Perfect for presentations and business content', '16:9', 'corporate', {
    defaultTransitions: ['slideLeft', 'slideRight'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 32, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#2c3e50',
  }),
  createTemplate('landscape-travel', 'Travel Adventure', 'Dynamic travel video with pan effects', '16:9', 'creative', {
    defaultTransitions: ['wipeLeft', 'wipeRight'],
    defaultKenBurns: 'panRight',
    defaultDuration: 4,
    textStyles: { fontSize: 40, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#1a1a2e',
  }),
  createTemplate('landscape-wedding', 'Wedding Romance', 'Elegant and romantic style for special moments', '16:9', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'zoomInPanRight',
    defaultDuration: 4,
    textStyles: { fontSize: 38, fontWeight: 'light', color: '#ffd700' },
    backgroundColor: '#2d132c',
  }),
  createTemplate('landscape-nature', 'Nature Documentary', 'Documentary style with dramatic Ken Burns', '16:9', 'cinematic', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 5,
    textStyles: { fontSize: 34, fontWeight: 'normal', color: '#90ee90' },
    backgroundColor: '#0d1f22',
  }),
  createTemplate('landscape-tech', 'Tech Showcase', 'Modern tech product showcase', '16:9', 'modern', {
    defaultTransitions: ['flipX', 'zoomIn'],
    defaultKenBurns: 'none',
    defaultDuration: 2.5,
    textStyles: { fontSize: 36, fontWeight: 'bold', color: '#00d4ff' },
    backgroundColor: '#0f0f23',
  }),
  createTemplate('landscape-sports', 'Sports Action', 'High energy transitions for sports content', '16:9', 'creative', {
    defaultTransitions: ['bounce', 'zoomIn'],
    defaultKenBurns: 'panLeft',
    defaultDuration: 2,
    textStyles: { fontSize: 48, fontWeight: 'bold', color: '#ff4500' },
    backgroundColor: '#1a0a0a',
  }),
  createTemplate('landscape-food', 'Culinary Delights', 'Beautiful food presentation style', '16:9', 'minimal', {
    defaultTransitions: ['fade', 'slideRight'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3.5,
    textStyles: { fontSize: 34, fontWeight: 'light', color: '#fff8dc' },
    backgroundColor: '#2a1810',
  }),
  createTemplate('landscape-music', 'Music Video', 'Dynamic music video style', '16:9', 'creative', {
    defaultTransitions: ['pulse', 'heartBeat'],
    defaultKenBurns: 'zoomOutPanRight',
    defaultDuration: 2,
    textStyles: { fontSize: 40, fontWeight: 'bold', color: '#ff1493' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('landscape-education', 'Educational', 'Clear and engaging educational content', '16:9', 'corporate', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 32, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1e3a5f',
  }),
  createTemplate('landscape-retro', 'Retro Vintage', 'Nostalgic vintage feel', '16:9', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'panRight',
    defaultDuration: 4,
    textStyles: { fontSize: 36, fontWeight: 'bold', color: '#ffd700' },
    backgroundColor: '#2c1810',
  }),
  createTemplate('landscape-minimal', 'Pure Minimal', 'Ultra clean minimal design', '16:9', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 30, fontWeight: 'light', color: '#ffffff' },
    backgroundColor: '#ffffff',
  }),
  createTemplate('landscape-dark', 'Dark Cinematic', 'Dark and moody cinematic style', '16:9', 'cinematic', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'zoomOut',
    defaultDuration: 4,
    textStyles: { fontSize: 38, fontWeight: 'bold', color: '#c0c0c0' },
    backgroundColor: '#000000',
  }),
  createTemplate('landscape-real-estate', 'Real Estate', 'Property showcase style', '16:9', 'corporate', {
    defaultTransitions: ['slideLeft', 'fade'],
    defaultKenBurns: 'panRight',
    defaultDuration: 3.5,
    textStyles: { fontSize: 34, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#1a2634',
  }),
  createTemplate('landscape-fashion', 'Fashion Editorial', 'High fashion editorial look', '16:9', 'creative', {
    defaultTransitions: ['fade', 'flipY'],
    defaultKenBurns: 'zoomInPanDown',
    defaultDuration: 3,
    textStyles: { fontSize: 32, fontWeight: 'light', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('landscape-documentary', 'Documentary', 'Classic documentary style', '16:9', 'cinematic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'panRight',
    defaultDuration: 5,
    textStyles: { fontSize: 30, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('landscape-epic', 'Epic Grand', 'Grand epic storytelling', '16:9', 'cinematic', {
    defaultTransitions: ['zoomIn', 'fade'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 5,
    textStyles: { fontSize: 44, fontWeight: 'bold', color: '#ffd700' },
    backgroundColor: '#0a0a14',
  }),
  createTemplate('landscape-slideshow', 'Classic Slideshow', 'Traditional photo slideshow', '16:9', 'classic', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 32, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('landscape-dynamic', 'Dynamic Energy', 'High energy dynamic transitions', '16:9', 'modern', {
    defaultTransitions: ['rotate', 'zoomIn', 'bounce'],
    defaultKenBurns: 'zoomInPanLeft',
    defaultDuration: 2.5,
    textStyles: { fontSize: 36, fontWeight: 'bold', color: '#00ff88' },
    backgroundColor: '#0a1a0a',
  }),
];

// 9:16 Portrait Templates (TikTok, Reels, Stories)
export const templates9x16: SlideshowTemplate[] = [
  createTemplate('portrait-viral', 'Viral Story', 'Trending viral content style', '9:16', 'modern', {
    defaultTransitions: ['zoomIn', 'slideLeft'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 2.5,
    textStyles: { fontSize: 32, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-tiktok', 'TikTok Trend', 'Fast-paced TikTok style', '9:16', 'creative', {
    defaultTransitions: ['bounce', 'pulse'],
    defaultKenBurns: 'zoomInPanUp',
    defaultDuration: 2,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ff0050' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-reels', 'Instagram Reels', 'Perfect for Instagram Reels', '9:16', 'modern', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'panUp',
    defaultDuration: 2.5,
    textStyles: { fontSize: 30, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('portrait-story', 'Story Time', 'Engaging story format', '9:16', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-product', 'Product Showcase', 'Vertical product display', '9:16', 'minimal', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#f5f5f5',
  }),
  createTemplate('portrait-fashion', 'Fashion Portrait', 'Vertical fashion content', '9:16', 'creative', {
    defaultTransitions: ['fade', 'flipX'],
    defaultKenBurns: 'zoomOutPanDown',
    defaultDuration: 3,
    textStyles: { fontSize: 28, fontWeight: 'light', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-fitness', 'Fitness Motivation', 'High energy fitness style', '9:16', 'creative', {
    defaultTransitions: ['zoomIn', 'bounce'],
    defaultKenBurns: 'zoomInPanUp',
    defaultDuration: 2,
    textStyles: { fontSize: 32, fontWeight: 'bold', color: '#ff4500' },
    backgroundColor: '#1a0a0a',
  }),
  createTemplate('portrait-food', 'Food Story', 'Vertical food content', '9:16', 'minimal', {
    defaultTransitions: ['fade', 'slideRight'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#fff8dc' },
    backgroundColor: '#2a1810',
  }),
  createTemplate('portrait-travel', 'Travel Story', 'Adventure vertical format', '9:16', 'cinematic', {
    defaultTransitions: ['fade', 'wipeUp'],
    defaultKenBurns: 'panUp',
    defaultDuration: 3.5,
    textStyles: { fontSize: 30, fontWeight: 'bold', color: '#00bfff' },
    backgroundColor: '#0a1a2a',
  }),
  createTemplate('portrait-beauty', 'Beauty Glam', 'Beauty and makeup style', '9:16', 'creative', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'zoomInPanRight',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'light', color: '#ffb6c1' },
    backgroundColor: '#1a0a14',
  }),
  createTemplate('portrait-motivation', 'Daily Motivation', 'Inspirational quotes style', '9:16', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ffd700' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-aesthetic', 'Aesthetic Vibes', 'Dreamy aesthetic style', '9:16', 'creative', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'zoomOut',
    defaultDuration: 3.5,
    textStyles: { fontSize: 24, fontWeight: 'light', color: '#dda0dd' },
    backgroundColor: '#1a0a1a',
  }),
  createTemplate('portrait-cinematic', 'Cinematic Portrait', 'Movie-like vertical content', '9:16', 'cinematic', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-sale', 'Flash Sale', 'Promotional content style', '9:16', 'modern', {
    defaultTransitions: ['bounce', 'pulse'],
    defaultKenBurns: 'none',
    defaultDuration: 2,
    textStyles: { fontSize: 34, fontWeight: 'bold', color: '#ff0000' },
    backgroundColor: '#1a0000',
  }),
  createTemplate('portrait-tutorial', 'Quick Tutorial', 'Step-by-step guide style', '9:16', 'corporate', {
    defaultTransitions: ['slideLeft'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a2e',
  }),
  createTemplate('portrait-behind', 'Behind The Scenes', 'Casual BTS style', '9:16', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'panRight',
    defaultDuration: 3,
    textStyles: { fontSize: 22, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-couple', 'Couple Goals', 'Romantic couple content', '9:16', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3.5,
    textStyles: { fontSize: 28, fontWeight: 'light', color: '#ff69b4' },
    backgroundColor: '#1a0a14',
  }),
  createTemplate('portrait-education', 'Quick Tips', 'Educational snippets', '9:16', 'corporate', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'bold', color: '#00ff88' },
    backgroundColor: '#0a1a0a',
  }),
  createTemplate('portrait-luxury', 'Luxury Lifestyle', 'Premium luxury feel', '9:16', 'cinematic', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'zoomInPanRight',
    defaultDuration: 4,
    textStyles: { fontSize: 26, fontWeight: 'light', color: '#ffd700' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('portrait-minimal', 'Clean Vertical', 'Simple clean design', '9:16', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'light', color: '#333333' },
    backgroundColor: '#ffffff',
  }),
];

// 1:1 Square Templates (Instagram Feed)
export const templates1x1: SlideshowTemplate[] = [
  createTemplate('square-instagram', 'Instagram Feed', 'Classic Instagram post style', '1:1', 'modern', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('square-product', 'Product Display', 'E-commerce product showcase', '1:1', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'bold', color: '#333333' },
    backgroundColor: '#ffffff',
  }),
  createTemplate('square-quote', 'Quote Card', 'Inspirational quote style', '1:1', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 32, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#2c3e50',
  }),
  createTemplate('square-promo', 'Promo Post', 'Sales and promotion style', '1:1', 'modern', {
    defaultTransitions: ['bounce', 'pulse'],
    defaultKenBurns: 'none',
    defaultDuration: 2.5,
    textStyles: { fontSize: 30, fontWeight: 'bold', color: '#ff4500' },
    backgroundColor: '#1a0000',
  }),
  createTemplate('square-menu', 'Menu Item', 'Restaurant menu style', '1:1', 'minimal', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3.5,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#fff8dc' },
    backgroundColor: '#2a1810',
  }),
  createTemplate('square-collage', 'Photo Collage', 'Multi-photo grid style', '1:1', 'creative', {
    defaultTransitions: ['fade', 'slideRight'],
    defaultKenBurns: 'panRight',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('square-wedding', 'Wedding Announcement', 'Wedding content style', '1:1', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 28, fontWeight: 'light', color: '#ffd700' },
    backgroundColor: '#2d132c',
  }),
  createTemplate('square-event', 'Event Announcement', 'Event promotion style', '1:1', 'modern', {
    defaultTransitions: ['zoomIn', 'fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'bold', color: '#00d4ff' },
    backgroundColor: '#0a1a2a',
  }),
  createTemplate('square-testimonial', 'Testimonial', 'Customer review style', '1:1', 'corporate', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 22, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a2a3a',
  }),
  createTemplate('square-fashion', 'Fashion Square', 'Fashion content square', '1:1', 'creative', {
    defaultTransitions: ['fade', 'flipY'],
    defaultKenBurns: 'zoomInPanDown',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'light', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('square-real-estate', 'Property Square', 'Real estate listing style', '1:1', 'corporate', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'panRight',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#1a2634',
  }),
  createTemplate('square-art', 'Art Gallery', 'Art showcase style', '1:1', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 20, fontWeight: 'light', color: '#333333' },
    backgroundColor: '#f5f5f5',
  }),
  createTemplate('square-recipe', 'Recipe Card', 'Food recipe style', '1:1', 'minimal', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3.5,
    textStyles: { fontSize: 24, fontWeight: 'normal', color: '#fff8dc' },
    backgroundColor: '#2a1810',
  }),
  createTemplate('square-team', 'Team Member', 'Team introduction style', '1:1', 'corporate', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 22, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a2e',
  }),
  createTemplate('square-holiday', 'Holiday Card', 'Festive holiday style', '1:1', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ff6b6b' },
    backgroundColor: '#1a0a0a',
  }),
  createTemplate('square-minimal', 'Minimal Square', 'Ultra clean minimal', '1:1', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 24, fontWeight: 'light', color: '#333333' },
    backgroundColor: '#ffffff',
  }),
  createTemplate('square-bold', 'Bold Statement', 'Bold impactful design', '1:1', 'modern', {
    defaultTransitions: ['zoomIn', 'bounce'],
    defaultKenBurns: 'none',
    defaultDuration: 2.5,
    textStyles: { fontSize: 34, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#000000',
  }),
  createTemplate('square-nature', 'Nature Square', 'Nature photography style', '1:1', 'cinematic', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 24, fontWeight: 'normal', color: '#90ee90' },
    backgroundColor: '#0d1f22',
  }),
  createTemplate('square-tech', 'Tech Square', 'Technology product style', '1:1', 'modern', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'bold', color: '#00d4ff' },
    backgroundColor: '#0f0f23',
  }),
  createTemplate('square-retro', 'Retro Square', 'Vintage retro style', '1:1', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'panRight',
    defaultDuration: 3.5,
    textStyles: { fontSize: 26, fontWeight: 'bold', color: '#ffd700' },
    backgroundColor: '#2c1810',
  }),
];

// 4:3 Standard Templates
export const templates4x3: SlideshowTemplate[] = [
  createTemplate('standard-classic', 'Classic Standard', 'Traditional slideshow format', '4:3', 'classic', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 30, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('standard-presentation', 'Presentation', 'Business presentation style', '4:3', 'corporate', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#2c3e50',
  }),
  createTemplate('standard-vintage', 'Vintage Slides', 'Old-school photo slides', '4:3', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 26, fontWeight: 'light', color: '#ffd700' },
    backgroundColor: '#2c1810',
  }),
  createTemplate('standard-tv', 'TV Broadcast', 'Traditional TV format', '4:3', 'corporate', {
    defaultTransitions: ['fade', 'wipeLeft'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 28, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('standard-education', 'Educational', 'Teaching content style', '4:3', 'corporate', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1e3a5f',
  }),
  createTemplate('standard-gallery', 'Art Gallery', 'Gallery presentation style', '4:3', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 4,
    textStyles: { fontSize: 22, fontWeight: 'light', color: '#333333' },
    backgroundColor: '#f5f5f5',
  }),
  createTemplate('standard-documentary', 'Documentary', 'Documentary style', '4:3', 'cinematic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'panRight',
    defaultDuration: 5,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('standard-photo', 'Photo Album', 'Photo album style', '4:3', 'classic', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3.5,
    textStyles: { fontSize: 24, fontWeight: 'light', color: '#ffffff' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('standard-minimal', 'Clean Standard', 'Minimal clean design', '4:3', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'light', color: '#333333' },
    backgroundColor: '#ffffff',
  }),
  createTemplate('standard-cinematic', 'Cinematic Standard', 'Cinematic feel', '4:3', 'cinematic', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 30, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#0a0a14',
  }),
  createTemplate('standard-family', 'Family Album', 'Family memories style', '4:3', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 4,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1410',
  }),
  createTemplate('standard-retro', 'Retro TV', 'Retro television style', '4:3', 'classic', {
    defaultTransitions: ['fade', 'slideRight'],
    defaultKenBurns: 'panRight',
    defaultDuration: 3.5,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ffd700' },
    backgroundColor: '#2c1810',
  }),
  createTemplate('standard-slideshow', 'Basic Slideshow', 'Simple slideshow', '4:3', 'minimal', {
    defaultTransitions: ['fade'],
    defaultKenBurns: 'none',
    defaultDuration: 3,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a1a',
  }),
  createTemplate('standard-travel', 'Travel Memories', 'Travel memories style', '4:3', 'creative', {
    defaultTransitions: ['fade', 'wipeLeft'],
    defaultKenBurns: 'panRight',
    defaultDuration: 4,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#00bfff' },
    backgroundColor: '#0a1a2a',
  }),
  createTemplate('standard-event', 'Event Recap', 'Event highlights style', '4:3', 'modern', {
    defaultTransitions: ['fade', 'zoomIn'],
    defaultKenBurns: 'zoomInPanLeft',
    defaultDuration: 3.5,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ffffff' },
    backgroundColor: '#1a1a2e',
  }),
  createTemplate('standard-kids', 'Kids Album', 'Children content style', '4:3', 'creative', {
    defaultTransitions: ['bounce', 'pulse'],
    defaultKenBurns: 'zoomIn',
    defaultDuration: 3,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ff69b4' },
    backgroundColor: '#1a0a14',
  }),
  createTemplate('standard-sports', 'Sports Highlights', 'Sports highlights style', '4:3', 'creative', {
    defaultTransitions: ['zoomIn', 'bounce'],
    defaultKenBurns: 'panLeft',
    defaultDuration: 2.5,
    textStyles: { fontSize: 32, fontWeight: 'bold', color: '#ff4500' },
    backgroundColor: '#1a0a0a',
  }),
  createTemplate('standard-music', 'Music Slides', 'Music presentation style', '4:3', 'creative', {
    defaultTransitions: ['fade', 'pulse'],
    defaultKenBurns: 'zoomOut',
    defaultDuration: 3,
    textStyles: { fontSize: 28, fontWeight: 'bold', color: '#ff1493' },
    backgroundColor: '#0a0a0a',
  }),
  createTemplate('standard-work', 'Work Portfolio', 'Professional portfolio', '4:3', 'corporate', {
    defaultTransitions: ['fade', 'slideLeft'],
    defaultKenBurns: 'none',
    defaultDuration: 3.5,
    textStyles: { fontSize: 26, fontWeight: 'normal', color: '#ffffff' },
    backgroundColor: '#1a1a2e',
  }),
  createTemplate('standard-church', 'Church Slides', 'Religious content style', '4:3', 'classic', {
    defaultTransitions: ['fade', 'dissolve'],
    defaultKenBurns: 'none',
    defaultDuration: 5,
    textStyles: { fontSize: 28, fontWeight: 'light', color: '#ffd700' },
    backgroundColor: '#1a1410',
  }),
];

// Get templates by aspect ratio
export const getTemplatesByAspectRatio = (ratio: AspectRatio): SlideshowTemplate[] => {
  switch (ratio) {
    case '16:9':
      return templates16x9;
    case '9:16':
      return templates9x16;
    case '1:1':
      return templates1x1;
    case '4:3':
      return templates4x3;
    default:
      return templates16x9;
  }
};

// Get all templates
export const getAllTemplates = (): SlideshowTemplate[] => [
  ...templates16x9,
  ...templates9x16,
  ...templates1x1,
  ...templates4x3,
];

// Get template by ID
export const getTemplateById = (id: string): SlideshowTemplate | undefined => {
  return getAllTemplates().find(t => t.id === id);
};
