'use client';

import React, { useCallback, useRef, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Timeline, 
  Preview, 
  WelcomeDialog,
  TemplateSelector,
  AspectRatioDropdown,
  ImageEditor,
  SlideEditDialog,
  AudioTrackPanel,
  EffectsModal,
} from '@/components/slideshow';
import { ExportPanel } from '@/components/slideshow/ExportPanelNew';
import { useSlideshowStore, detectOptimalImageFit } from '@/lib/slideshow/store';
import { generateDemoSlides } from '@/lib/slideshow/demo';
import { Film, Wand2, Sparkles, Layout } from 'lucide-react';
import type { Slide, AspectRatio, ImageTransform } from '@/lib/slideshow/types';

// Check localStorage outside of render to avoid hydration issues
const getInitialWelcomeState = () => {
  if (typeof window === 'undefined') return true;
  return !localStorage.getItem('slideshow-visited');
};

export default function SlideshowCreator() {
  const {
    slides,
    selectedSlideId,
    isPlaying,
    currentPreviewIndex,
    exportSettings,
    aspectRatio,
    selectedTemplate,
    audioSettings,
    addSlide,
    removeSlide,
    updateSlide,
    reorderSlides,
    selectSlide,
    duplicateSlide,
    play,
    pause,
    nextSlide,
    previousSlide,
    setCurrentPreviewIndex,
    setExportSettings,
    setAspectRatio,
    applyTemplate,
    setSlideTransition,
    updateImageTransform,
    updateKenBurns,
    setAudioTrack,
    setAudioSettings,
    reset,
    applyToAllSlides,
  } = useSlideshowStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showWelcome, setShowWelcome] = useState(getInitialWelcomeState);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showImageEditor, setShowImageEditor] = useState(false);
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [showSlideEditor, setShowSlideEditor] = useState(false);
  const [showEffectsModal, setShowEffectsModal] = useState(false);

  const selectedSlide = slides.find((s) => s.id === selectedSlideId) || null;
  const editingSlide = slides.find((s) => s.id === editingSlideId) || null;

  // Total duration for audio sync
  const totalDuration = useMemo(() => 
    slides.reduce((acc, slide) => acc + slide.duration, 0),
    [slides]);

  const handleAddSlide = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    // Process all selected files
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        return; // Skip non-image files
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        
        // Load image to get dimensions for intelligent fit detection
        const img = new window.Image();
        img.onload = () => {
          const imageWidth = img.width;
          const imageHeight = img.height;
          
          // Detect optimal fit based on image and container aspect ratios
          const optimalFit = detectOptimalImageFit(imageWidth, imageHeight, aspectRatio);
          
          const imageTransform: ImageTransform = {
            scale: optimalFit.scale,
            panX: optimalFit.panX,
            panY: optimalFit.panY,
            rotation: 0,
            fit: optimalFit.fit,
          };
          
          addSlide({
            imageUrl: dataUrl,
            text: '',
            textStyle: {
              content: '',
              fontSize: 32,
              fontWeight: 'bold',
              color: '#ffffff',
              position: 'bottom',
              animation: { type: 'fadeIn', delay: 0 },
            },
            duration: 3,
            transition: 'fade',
            transitionDuration: 500,
            imageTransform,
            kenBurns: {
              enabled: false,
              type: 'none',
              intensity: 5,
            },
            imageWidth,
            imageHeight,
            useBlurredBackground: true,
          });
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
    
    event.target.value = '';
  }, [addSlide, aspectRatio]);

  const handleLoadDemo = useCallback(() => {
    const demoSlides = generateDemoSlides();
    reset();
    demoSlides.forEach((slide) => {
      addSlide(slide);
    });
    setShowWelcome(false);
    localStorage.setItem('slideshow-visited', 'true');
  }, [addSlide, reset]);

  const handleCloseWelcome = useCallback(() => {
    setShowWelcome(false);
    localStorage.setItem('slideshow-visited', 'true');
  }, []);

  const handleEditImage = useCallback((slideId: string) => {
    setEditingSlideId(slideId);
    setShowImageEditor(true);
  }, []);

  const handleSlideClick = useCallback((slideId: string) => {
    selectSlide(slideId);
    setEditingSlideId(slideId);
    setShowSlideEditor(true);
  }, [selectSlide]);

  const handleApplyTemplate = useCallback((template: typeof selectedTemplate) => {
    if (template) {
      applyTemplate(template);
    }
  }, [applyTemplate]);

  const handleApplyToAllSlides = useCallback((updates: Partial<Slide>) => {
    applyToAllSlides(updates);
  }, [applyToAllSlides]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hidden file input for multiple files */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Welcome Dialog */}
      <WelcomeDialog
        open={showWelcome}
        onOpenChange={handleCloseWelcome}
        onLoadDemo={handleLoadDemo}
      />

      {/* Template Selector Dialog */}
      <TemplateSelector
        open={showTemplateSelector}
        onOpenChange={setShowTemplateSelector}
        aspectRatio={aspectRatio}
        selectedTemplateId={selectedTemplate?.id || null}
        onSelectTemplate={handleApplyTemplate}
      />

      {/* Image Editor Dialog */}
      <ImageEditor
        open={showImageEditor}
        onOpenChange={setShowImageEditor}
        slide={editingSlide}
        aspectRatio={aspectRatio}
        onUpdateTransform={(transform) => {
          if (editingSlideId) {
            updateImageTransform(editingSlideId, transform);
          }
        }}
        onUpdateKenBurns={(kenBurns) => {
          if (editingSlideId) {
            updateKenBurns(editingSlideId, kenBurns);
          }
        }}
      />

      {/* Slide Edit Dialog */}
      <SlideEditDialog
        open={showSlideEditor}
        onOpenChange={setShowSlideEditor}
        slide={editingSlide}
        onUpdateSlide={updateSlide}
        onDeleteSlide={removeSlide}
        onDuplicateSlide={duplicateSlide}
        onEditImage={() => {
          setShowSlideEditor(false);
          setShowImageEditor(true);
        }}
      />

      {/* Effects Modal */}
      <EffectsModal
        open={showEffectsModal}
        onOpenChange={setShowEffectsModal}
        slides={slides}
        selectedSlideId={selectedSlideId}
        aspectRatio={aspectRatio}
        onUpdateSlide={updateSlide}
        onApplyToAllSlides={handleApplyToAllSlides}
      />

      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Film className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Slideshow Creator</h1>
                <p className="text-xs text-muted-foreground">Create stunning videos with CSS3 animations</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowTemplateSelector(true)}
                className="gap-1"
              >
                <Wand2 className="w-4 h-4" />
                Templates
              </Button>
              {slides.length === 0 && (
                <Button variant="secondary" size="sm" onClick={handleLoadDemo}>
                  Load Demo
                </Button>
              )}
              <ExportPanel
                slides={slides}
                settings={exportSettings}
                audioSettings={audioSettings}
                aspectRatio={aspectRatio}
                totalDuration={totalDuration}
                onUpdateSettings={setExportSettings}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col gap-4 p-4 overflow-hidden">
          {/* Preview with controls */}
          <div className="flex-1 flex flex-col min-w-0 gap-3">
            {/* Controls Row - Aspect Ratio, Effects, Template Badge */}
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-3">
                {/* Aspect Ratio Dropdown */}
                <AspectRatioDropdown
                  value={aspectRatio}
                  onChange={(ratio) => setAspectRatio(ratio)}
                />
                
                {/* Effects Button */}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowEffectsModal(true)}
                  className="gap-1"
                >
                  <Sparkles className="w-4 h-4" />
                  Effects
                  {selectedSlide?.kenBurns?.enabled && (
                    <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                      KB
                    </Badge>
                  )}
                  {(selectedSlide?.overlayEffects?.length || 0) > 0 && (
                    <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                      {selectedSlide?.overlayEffects?.length}
                    </Badge>
                  )}
                </Button>

                {selectedTemplate && (
                  <Badge variant="secondary" className="gap-1">
                    <Wand2 className="w-3 h-3" />
                    {selectedTemplate.name}
                  </Badge>
                )}
              </div>

              <div className="text-sm text-muted-foreground">
                {slides.length} slide{slides.length !== 1 ? 's' : ''} • {totalDuration.toFixed(1)}s
              </div>
            </div>

            {/* Preview */}
            <div className="flex-1 min-h-0 flex justify-center">
              <div className="w-full max-w-4xl">
                <Preview
                  slides={slides}
                  isPlaying={isPlaying}
                  currentPreviewIndex={currentPreviewIndex}
                  aspectRatio={aspectRatio}
                  audioSettings={audioSettings}
                  onPlay={play}
                  onPause={pause}
                  onNextSlide={nextSlide}
                  onPreviousSlide={previousSlide}
                  onSetIndex={setCurrentPreviewIndex}
                />
              </div>
            </div>
            
            {/* Timeline */}
            <div className="border rounded-lg p-4 bg-card">
              <Timeline
                slides={slides}
                selectedSlideId={selectedSlideId}
                onSelectSlide={handleSlideClick}
                onReorderSlides={reorderSlides}
                onAddSlide={handleAddSlide}
                onRemoveSlide={removeSlide}
                onSetTransition={setSlideTransition}
                onEditImage={handleEditImage}
              />
            </div>

            {/* Audio Track Panel */}
            <div className="border rounded-lg p-4 bg-card">
              <AudioTrackPanel
                audioSettings={audioSettings}
                totalDuration={totalDuration}
                onUpdateSettings={setAudioSettings}
                onSelectTrack={setAudioTrack}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm py-3 px-4">
        <div className="container mx-auto flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              {audioSettings?.enabled && audioSettings?.track ? (
                <>
                  Audio: {audioSettings.track.name}
                </>
              ) : (
                'No audio'
              )}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs">Powered by CSS3 & MediaRecorder API</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
