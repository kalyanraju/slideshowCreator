'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Sparkles, 
  Sun, 
  Film, 
  Wand2, 
  Shapes, 
  Palette,
  Trash2,
  Copy,
  Layers,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { OverlayEffect, OverlayEffectType, Slide, BackgroundEffect, AspectRatio } from '@/lib/slideshow/types';
import { OVERLAY_EFFECTS, BACKGROUND_EFFECTS, BackgroundEffectConfig } from '@/lib/slideshow/types';

interface OverlayEffectsPanelProps {
  slide: Slide | null;
  aspectRatio: AspectRatio;
  onUpdateSlide: (id: string, updates: Partial<Slide>) => void;
  onApplyToAllSlides?: (updates: Partial<Slide>) => void;
}

const categoryIcons = {
  particles: Sparkles,
  light: Sun,
  film: Film,
  creative: Wand2,
  geometric: Shapes,
  artistic: Palette,
};

const categoryLabels = {
  particles: 'Particles',
  light: 'Light',
  film: 'Film',
  creative: 'Creative',
  geometric: 'Shapes',
  artistic: 'Artistic',
};

const defaultBackgroundEffect: BackgroundEffect = {
  type: 'none',
  color1: '#000000',
  color2: '#1a1a2e',
  opacity: 1,
  blur: 20,
  animated: false,
};

export function OverlayEffectsPanel({
  slide,
  aspectRatio,
  onUpdateSlide,
  onApplyToAllSlides,
}: OverlayEffectsPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<'particles' | 'light' | 'film' | 'creative' | 'geometric' | 'artistic'>('particles');
  const [showBackgroundPanel, setShowBackgroundPanel] = useState(false);

  if (!slide) {
    return (
      <Card className="p-6 text-center text-muted-foreground">
        <Layers className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Select a slide to add effects</p>
      </Card>
    );
  }

  const effects = OVERLAY_EFFECTS.filter(e => e.category === selectedCategory);

  const addEffect = (effectType: OverlayEffectType) => {
    const config = OVERLAY_EFFECTS.find(e => e.type === effectType);
    if (!config) return;

    const newEffect: OverlayEffect = {
      id: `effect-${Date.now()}`,
      type: effectType,
      intensity: config.defaultIntensity,
      opacity: config.defaultOpacity,
      speed: config.defaultSpeed,
    };

    onUpdateSlide(slide.id, {
      overlayEffects: [...(slide.overlayEffects || []), newEffect],
    });
  };

  const removeEffect = (effectId: string) => {
    onUpdateSlide(slide.id, {
      overlayEffects: (slide.overlayEffects || []).filter(e => e.id !== effectId),
    });
  };

  const updateEffect = (effectId: string, updates: Partial<OverlayEffect>) => {
    onUpdateSlide(slide.id, {
      overlayEffects: (slide.overlayEffects || []).map(e => 
        e.id === effectId ? { ...e, ...updates } : e
      ),
    });
  };

  const setBackgroundEffect = (config: BackgroundEffectConfig) => {
    const newBg: BackgroundEffect = {
      type: config.type,
      color1: '#1a1a2e',
      color2: '#16213e',
      opacity: 1,
      blur: 20,
      animated: config.type !== 'none',
    };
    onUpdateSlide(slide.id, { backgroundEffect: newBg });
  };

  const updateBackgroundEffect = (updates: Partial<BackgroundEffect>) => {
    onUpdateSlide(slide.id, {
      backgroundEffect: { ...(slide.backgroundEffect || defaultBackgroundEffect), ...updates },
    });
  };

  const toggleBlurredBackground = () => {
    onUpdateSlide(slide.id, {
      useBlurredBackground: !slide.useBlurredBackground,
    });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Effects</h3>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowBackgroundPanel(!showBackgroundPanel)}
          >
            <Layers className="w-4 h-4 mr-1" />
            Background
          </Button>
        </div>
      </div>

      {/* Blurred Background Toggle */}
      <Card className="p-3">
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Blurred Image Background</Label>
            <p className="text-xs text-muted-foreground">Use blurred version of image as background</p>
          </div>
          <Button
            variant={slide.useBlurredBackground ? 'default' : 'outline'}
            size="sm"
            onClick={toggleBlurredBackground}
          >
            {slide.useBlurredBackground ? 'On' : 'Off'}
          </Button>
        </div>
      </Card>

      {/* Background Effect Panel */}
      {showBackgroundPanel && (
        <Card className="p-3 space-y-3">
          <h4 className="text-sm font-medium">Background Effect</h4>
          <div className="grid grid-cols-4 gap-2">
            {BACKGROUND_EFFECTS.map((bg) => (
              <Button
                key={bg.type}
                variant={slide.backgroundEffect?.type === bg.type ? 'default' : 'outline'}
                size="sm"
                className="flex flex-col h-auto py-2"
                onClick={() => setBackgroundEffect(bg)}
              >
                <span className="text-lg">{bg.icon}</span>
                <span className="text-[10px] mt-1">{bg.label}</span>
              </Button>
            ))}
          </div>

          {slide.backgroundEffect && slide.backgroundEffect.type !== 'none' && (
            <div className="space-y-3 pt-2 border-t">
              <div className="space-y-2">
                <Label className="text-xs">Blur: {slide.backgroundEffect.blur}px</Label>
                <Slider
                  value={[slide.backgroundEffect.blur]}
                  onValueChange={([value]) => updateBackgroundEffect({ blur: value })}
                  max={50}
                  min={0}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Opacity: {Math.round(slide.backgroundEffect.opacity * 100)}%</Label>
                <Slider
                  value={[slide.backgroundEffect.opacity * 100]}
                  onValueChange={([value]) => updateBackgroundEffect({ opacity: value / 100 })}
                  max={100}
                />
              </div>
              <div className="flex gap-2">
                <div className="flex-1 space-y-1">
                  <Label className="text-xs">Color 1</Label>
                  <Input
                    type="color"
                    value={slide.backgroundEffect.color1}
                    onChange={(e) => updateBackgroundEffect({ color1: e.target.value })}
                    className="h-8 p-1"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <Label className="text-xs">Color 2</Label>
                  <Input
                    type="color"
                    value={slide.backgroundEffect.color2 || '#1a1a2e'}
                    onChange={(e) => updateBackgroundEffect({ color2: e.target.value })}
                    className="h-8 p-1"
                  />
                </div>
              </div>
            </div>
          )}
        </Card>
      )}

      {/* Active Effects */}
      {(slide.overlayEffects?.length || 0) > 0 && (
        <Card className="p-3 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium">Active Effects ({slide.overlayEffects?.length || 0})</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onApplyToAllSlides?.({ overlayEffects: slide.overlayEffects })}
              className="text-xs"
            >
              <Copy className="w-3 h-3 mr-1" />
              Apply to All
            </Button>
          </div>
          <ScrollArea className="max-h-40">
            <div className="space-y-2">
              {slide.overlayEffects?.map((effect) => {
                const config = OVERLAY_EFFECTS.find(e => e.type === effect.type);
                return (
                  <div key={effect.id} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                    <span className="text-lg">{config?.icon}</span>
                    <span className="flex-1 text-sm">{config?.label}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => removeEffect(effect.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          {/* Effect Controls */}
          {slide.overlayEffects && slide.overlayEffects.length > 0 && (
            <div className="space-y-3 pt-2 border-t">
              {slide.overlayEffects.map((effect) => {
                const config = OVERLAY_EFFECTS.find(e => e.type === effect.type);
                return (
                  <div key={effect.id} className="space-y-2">
                    <Label className="text-xs">{config?.label} Settings</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <Label className="text-[10px] text-muted-foreground">Intensity</Label>
                        <Slider
                          value={[effect.intensity]}
                          onValueChange={([value]) => updateEffect(effect.id, { intensity: value })}
                          max={100}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-[10px] text-muted-foreground">Opacity</Label>
                        <Slider
                          value={[effect.opacity * 100]}
                          onValueChange={([value]) => updateEffect(effect.id, { opacity: value / 100 })}
                          max={100}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-[10px] text-muted-foreground">Speed</Label>
                        <Slider
                          value={[effect.speed]}
                          onValueChange={([value]) => updateEffect(effect.id, { speed: value })}
                          max={10}
                          min={1}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      )}

      {/* Effect Categories */}
      <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as typeof selectedCategory)}>
        <TabsList className="grid grid-cols-6 w-full">
          {Object.entries(categoryLabels).map(([key, label]) => {
            const Icon = categoryIcons[key as keyof typeof categoryIcons];
            return (
              <TabsTrigger key={key} value={key} className="p-2">
                <Icon className="w-4 h-4" />
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-4">
          <ScrollArea className="max-h-64">
            <div className="grid grid-cols-4 gap-2">
              {effects.map((effect) => (
                <Button
                  key={effect.type}
                  variant="outline"
                  size="sm"
                  className="flex flex-col h-auto py-2 relative"
                  onClick={() => addEffect(effect.type)}
                >
                  <span className="text-lg">{effect.icon}</span>
                  <span className="text-[10px] mt-1">{effect.label}</span>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>

      {/* Apply to All Button */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => onApplyToAllSlides?.({
          useBlurredBackground: slide.useBlurredBackground,
          backgroundEffect: slide.backgroundEffect,
        })}
      >
        <Copy className="w-4 h-4 mr-2" />
        Apply Background Settings to All Slides
      </Button>
    </div>
  );
}
