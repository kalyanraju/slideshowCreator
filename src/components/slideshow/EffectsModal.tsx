'use client';

import React, { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
  Move,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { 
  OverlayEffect, 
  OverlayEffectType, 
  Slide, 
  BackgroundEffect, 
  AspectRatio,
  KenBurnsType,
  KenBurnsEffect 
} from '@/lib/slideshow/types';
import { OVERLAY_EFFECTS, BACKGROUND_EFFECTS, BackgroundEffectConfig, KEN_BURNS_OPTIONS } from '@/lib/slideshow/types';

interface EffectsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slides: Slide[];
  selectedSlideId: string | null;
  aspectRatio: AspectRatio;
  onUpdateSlide: (id: string, updates: Partial<Slide>) => void;
  onApplyToAllSlides: (updates: Partial<Slide>) => void;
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

export function EffectsModal({
  open,
  onOpenChange,
  slides,
  selectedSlideId,
  aspectRatio,
  onUpdateSlide,
  onApplyToAllSlides,
}: EffectsModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<'particles' | 'light' | 'film' | 'creative' | 'geometric' | 'artistic'>('particles');
  const [activeTab, setActiveTab] = useState<'overlays' | 'kenburns' | 'background'>('overlays');
  const [targetSlideId, setTargetSlideId] = useState<string | null>(null);

  // Get the slide to edit (use selected or target)
  const editSlideId = targetSlideId || selectedSlideId;
  const slide = slides.find(s => s.id === editSlideId) || null;
  const slideIndex = slide ? slides.findIndex(s => s.id === slide.id) + 1 : 0;

  const effects = OVERLAY_EFFECTS.filter(e => e.category === selectedCategory);

  const addEffect = (effectType: OverlayEffectType) => {
    if (!slide) return;
    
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
    if (!slide) return;
    
    onUpdateSlide(slide.id, {
      overlayEffects: (slide.overlayEffects || []).filter(e => e.id !== effectId),
    });
  };

  const updateEffect = (effectId: string, updates: Partial<OverlayEffect>) => {
    if (!slide) return;
    
    onUpdateSlide(slide.id, {
      overlayEffects: (slide.overlayEffects || []).map(e => 
        e.id === effectId ? { ...e, ...updates } : e
      ),
    });
  };

  const setBackgroundEffect = (config: BackgroundEffectConfig) => {
    if (!slide) return;
    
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
    if (!slide) return;
    
    onUpdateSlide(slide.id, {
      backgroundEffect: { ...(slide.backgroundEffect || defaultBackgroundEffect), ...updates },
    });
  };

  const toggleBlurredBackground = () => {
    if (!slide) return;
    
    onUpdateSlide(slide.id, {
      useBlurredBackground: !slide.useBlurredBackground,
    });
  };

  const updateKenBurns = (updates: Partial<KenBurnsEffect>) => {
    if (!slide) return;
    
    onUpdateSlide(slide.id, {
      kenBurns: { ...slide.kenBurns, ...updates },
    });
  };

  const applyKenBurnsToAll = (kenBurns: KenBurnsEffect) => {
    onApplyToAllSlides({ kenBurns });
  };

  const applyEffectsToAll = () => {
    if (!slide) return;
    
    onApplyToAllSlides({
      overlayEffects: slide.overlayEffects,
      useBlurredBackground: slide.useBlurredBackground,
      backgroundEffect: slide.backgroundEffect,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Effects</DialogTitle>
            <div className="flex items-center gap-2">
              <Label className="text-sm">Slide:</Label>
              <Select 
                value={editSlideId || ''} 
                onValueChange={(v) => setTargetSlideId(v === selectedSlideId ? null : v)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select slide">
                    {slide ? `Slide ${slideIndex}` : 'Select slide'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {slides.map((s, idx) => (
                    <SelectItem key={s.id} value={s.id}>
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-6 rounded overflow-hidden">
                          <img src={s.imageUrl} alt="" className="w-full h-full object-cover" />
                        </span>
                        <span>Slide {idx + 1}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </DialogHeader>

        {!slide ? (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <Layers className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-lg font-medium mb-1">No Slide Selected</p>
              <p className="text-sm">Select a slide from the dropdown above</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-hidden flex flex-col">
            {/* Slide Preview */}
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg mb-4">
              <div className="w-16 h-10 rounded overflow-hidden">
                <img src={slide.imageUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="font-medium">Slide {slideIndex}</div>
                <div className="text-xs text-muted-foreground">
                  Duration: {slide.duration}s
                </div>
              </div>
              <div className="flex gap-1">
                {slide.kenBurns?.enabled && (
                  <Badge variant="secondary" className="text-xs">
                    <Move className="w-3 h-3 mr-1" />
                    Ken Burns
                  </Badge>
                )}
                {(slide.overlayEffects?.length || 0) > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    <Sparkles className="w-3 h-3 mr-1" />
                    {slide.overlayEffects?.length} Effects
                  </Badge>
                )}
              </div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="flex-1 flex flex-col overflow-hidden">
              <TabsList className="grid grid-cols-3 w-full">
                <TabsTrigger value="overlays" className="gap-1">
                  <Sparkles className="w-4 h-4" />
                  Overlay Effects
                </TabsTrigger>
                <TabsTrigger value="kenburns" className="gap-1">
                  <Move className="w-4 h-4" />
                  Ken Burns
                </TabsTrigger>
                <TabsTrigger value="background" className="gap-1">
                  <Layers className="w-4 h-4" />
                  Background
                </TabsTrigger>
              </TabsList>

              {/* Overlay Effects Tab */}
              <TabsContent value="overlays" className="flex-1 overflow-hidden mt-4">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-4">
                    {/* Active Effects */}
                    {(slide.overlayEffects?.length || 0) > 0 && (
                      <Card className="p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium">Active Effects ({slide.overlayEffects?.length || 0})</h4>
                        </div>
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
                                  <X className="w-3 h-3" />
                                </Button>
                              </div>
                            );
                          })}
                        </div>
                      </Card>
                    )}

                    {/* Effect Categories */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {Object.entries(categoryLabels).map(([key, label]) => {
                        const Icon = categoryIcons[key as keyof typeof categoryIcons];
                        return (
                          <Button
                            key={key}
                            variant={selectedCategory === key ? 'default' : 'outline'}
                            size="sm"
                            className="gap-1 shrink-0"
                            onClick={() => setSelectedCategory(key as typeof selectedCategory)}
                          >
                            <Icon className="w-4 h-4" />
                            {label}
                          </Button>
                        );
                      })}
                    </div>

                    {/* Effects Grid */}
                    <div className="grid grid-cols-5 gap-2">
                      {effects.map((effect) => {
                        const isActive = slide.overlayEffects?.some(e => e.type === effect.type);
                        return (
                          <Button
                            key={effect.type}
                            variant={isActive ? 'default' : 'outline'}
                            size="sm"
                            className="flex flex-col h-auto py-2 relative"
                            onClick={() => addEffect(effect.type)}
                          >
                            <span className="text-lg">{effect.icon}</span>
                            <span className="text-[10px] mt-1">{effect.label}</span>
                            {isActive && (
                              <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary-foreground" />
                            )}
                          </Button>
                        );
                      })}
                    </div>

                    {/* Effect Settings */}
                    {slide.overlayEffects && slide.overlayEffects.length > 0 && (
                      <Card className="p-3 space-y-3">
                        <h4 className="text-sm font-medium">Effect Settings</h4>
                        {slide.overlayEffects.map((effect) => {
                          const config = OVERLAY_EFFECTS.find(e => e.type === effect.type);
                          return (
                            <div key={effect.id} className="space-y-2 pb-3 border-b last:border-0 last:pb-0">
                              <div className="flex items-center gap-2">
                                <span>{config?.icon}</span>
                                <Label className="text-sm">{config?.label}</Label>
                              </div>
                              <div className="grid grid-cols-3 gap-3">
                                <div>
                                  <Label className="text-xs text-muted-foreground">Intensity</Label>
                                  <Slider
                                    value={[effect.intensity]}
                                    onValueChange={([value]) => updateEffect(effect.id, { intensity: value })}
                                    max={100}
                                    className="mt-1"
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs text-muted-foreground">Opacity</Label>
                                  <Slider
                                    value={[effect.opacity * 100]}
                                    onValueChange={([value]) => updateEffect(effect.id, { opacity: value / 100 })}
                                    max={100}
                                    className="mt-1"
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs text-muted-foreground">Speed</Label>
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
                      </Card>
                    )}

                    {/* Apply to All */}
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={applyEffectsToAll}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Apply All Effects to All Slides
                    </Button>
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* Ken Burns Tab */}
              <TabsContent value="kenburns" className="flex-1 overflow-hidden mt-4">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-4">
                    {/* Ken Burns Toggle */}
                    <Card className="p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-medium">Ken Burns Effect</h4>
                          <p className="text-xs text-muted-foreground">Add smooth pan and zoom animation</p>
                        </div>
                        <Button
                          variant={slide.kenBurns?.enabled ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => updateKenBurns({ enabled: !slide.kenBurns?.enabled })}
                        >
                          {slide.kenBurns?.enabled ? 'Enabled' : 'Disabled'}
                        </Button>
                      </div>

                      {slide.kenBurns?.enabled && (
                        <>
                          {/* Ken Burns Types */}
                          <div className="space-y-2">
                            <Label className="text-sm">Animation Type</Label>
                            <div className="grid grid-cols-4 gap-2">
                              {KEN_BURNS_OPTIONS.map((option) => (
                                <Button
                                  key={option.type}
                                  variant={slide.kenBurns?.type === option.type ? 'default' : 'outline'}
                                  size="sm"
                                  className="flex flex-col h-auto py-2"
                                  onClick={() => updateKenBurns({ type: option.type })}
                                >
                                  <span className="text-xs font-medium">{option.label}</span>
                                </Button>
                              ))}
                            </div>
                          </div>

                          {/* Intensity */}
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <Label className="text-sm">Intensity</Label>
                              <span className="text-xs text-muted-foreground">{slide.kenBurns?.intensity || 5}</span>
                            </div>
                            <Slider
                              value={[slide.kenBurns?.intensity || 5]}
                              onValueChange={([value]) => updateKenBurns({ intensity: value })}
                              max={10}
                              min={1}
                            />
                          </div>

                          {/* Apply to All */}
                          <Button
                            variant="outline"
                            className="w-full"
                            onClick={() => applyKenBurnsToAll(slide.kenBurns)}
                          >
                            <Copy className="w-4 h-4 mr-2" />
                            Apply Ken Burns to All Slides
                          </Button>
                        </>
                      )}
                    </Card>
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* Background Tab */}
              <TabsContent value="background" className="flex-1 overflow-hidden mt-4">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-4">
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

                    {/* Background Effect */}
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

                    {/* Apply to All */}
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => onApplyToAllSlides({
                        useBlurredBackground: slide.useBlurredBackground,
                        backgroundEffect: slide.backgroundEffect,
                      })}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Apply Background Settings to All Slides
                    </Button>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
