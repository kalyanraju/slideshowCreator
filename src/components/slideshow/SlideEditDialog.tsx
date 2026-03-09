'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Type, 
  Image as ImageIcon, 
  Clock, 
  Sparkles, 
  Trash2, 
  Copy,
  Palette,
  Square,
  AlignCenter,
  AlignLeft,
  AlignRight,
} from 'lucide-react';
import type { Slide, TransitionStyle, TextStyle, KenBurnsType } from '@/lib/slideshow/types';
import { ANIMATION_STYLES, KEN_BURNS_OPTIONS } from '@/lib/slideshow/types';

interface SlideEditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slide: Slide | null;
  onUpdateSlide: (id: string, updates: Partial<Slide>) => void;
  onDeleteSlide: (id: string) => void;
  onDuplicateSlide: (id: string) => void;
  onEditImage: () => void;
}

const textAnimations = [
  { value: 'none', label: 'None' },
  { value: 'fadeIn', label: 'Fade In' },
  { value: 'slideIn', label: 'Slide In' },
  { value: 'bounce', label: 'Bounce' },
  { value: 'scale', label: 'Scale' },
  { value: 'glow', label: 'Glow' },
  { value: 'wave', label: 'Wave' },
];

const textPositions = [
  { value: 'top', label: 'Top', icon: AlignLeft },
  { value: 'center', label: 'Center', icon: AlignCenter },
  { value: 'bottom', label: 'Bottom', icon: AlignRight },
];

const fontWeights = [
  { value: 'light', label: 'Light' },
  { value: 'normal', label: 'Normal' },
  { value: 'bold', label: 'Bold' },
];

export function SlideEditDialog({
  open,
  onOpenChange,
  slide,
  onUpdateSlide,
  onDeleteSlide,
  onDuplicateSlide,
  onEditImage,
}: SlideEditDialogProps) {
  if (!slide) return null;

  const handleTextChange = (text: string) => {
    onUpdateSlide(slide.id, { text });
  };

  const handleTextStyleChange = (updates: Partial<TextStyle>) => {
    onUpdateSlide(slide.id, {
      textStyle: { ...slide.textStyle, ...updates },
    });
  };

  const handleDurationChange = (duration: number) => {
    onUpdateSlide(slide.id, { duration });
  };

  const handleTransitionChange = (transition: TransitionStyle) => {
    onUpdateSlide(slide.id, { transition });
  };

  const handleKenBurnsChange = (enabled: boolean, type?: KenBurnsType) => {
    onUpdateSlide(slide.id, {
      kenBurns: {
        ...slide.kenBurns,
        enabled,
        type: type || slide.kenBurns.type,
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Edit Slide
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="text" className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="text" className="gap-1">
              <Type className="w-4 h-4" />
              Text
            </TabsTrigger>
            <TabsTrigger value="timing" className="gap-1">
              <Clock className="w-4 h-4" />
              Timing
            </TabsTrigger>
            <TabsTrigger value="style" className="gap-1">
              <Palette className="w-4 h-4" />
              Style
            </TabsTrigger>
            <TabsTrigger value="effects" className="gap-1">
              <Sparkles className="w-4 h-4" />
              Effects
            </TabsTrigger>
          </TabsList>
          
          <ScrollArea className="flex-1 mt-4">
            <div className="space-y-4 p-1">
              {/* Text Tab */}
              <TabsContent value="text" className="mt-0 space-y-4">
                <div className="space-y-2">
                  <Label>Text Content</Label>
                  <Input
                    value={slide.text || ''}
                    onChange={(e) => handleTextChange(e.target.value)}
                    placeholder="Enter text to display on slide..."
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Font Size: {slide.textStyle.fontSize}px</Label>
                    <Slider
                      value={[slide.textStyle.fontSize]}
                      onValueChange={([value]) => handleTextStyleChange({ fontSize: value })}
                      min={12}
                      max={120}
                      step={1}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Font Weight</Label>
                    <Select
                      value={slide.textStyle.fontWeight}
                      onValueChange={(value) => handleTextStyleChange({ fontWeight: value as TextStyle['fontWeight'] })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {fontWeights.map((fw) => (
                          <SelectItem key={fw.value} value={fw.value}>
                            {fw.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Text Color</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={slide.textStyle.color}
                      onChange={(e) => handleTextStyleChange({ color: e.target.value })}
                      className="w-12 h-10 p-1"
                    />
                    <Input
                      value={slide.textStyle.color}
                      onChange={(e) => handleTextStyleChange({ color: e.target.value })}
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Position</Label>
                  <div className="flex gap-2">
                    {textPositions.map((pos) => (
                      <Button
                        key={pos.value}
                        variant={slide.textStyle.position === pos.value ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleTextStyleChange({ position: pos.value as TextStyle['position'] })}
                        className="flex-1"
                      >
                        <pos.icon className="w-4 h-4 mr-1" />
                        {pos.label}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Text Animation</Label>
                  <Select
                    value={slide.textStyle.animation?.type || 'none'}
                    onValueChange={(value) => handleTextStyleChange({
                      animation: { ...slide.textStyle.animation, type: value as TextStyle['animation']['type'], delay: slide.textStyle.animation?.delay || 0 }
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {textAnimations.map((anim) => (
                        <SelectItem key={anim.value} value={anim.value}>
                          {anim.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>
              
              {/* Timing Tab */}
              <TabsContent value="timing" className="mt-0 space-y-4">
                <div className="space-y-2">
                  <Label>Duration: {slide.duration}s</Label>
                  <Slider
                    value={[slide.duration]}
                    onValueChange={([value]) => handleDurationChange(value)}
                    min={0.5}
                    max={30}
                    step={0.5}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Transition</Label>
                  <Select
                    value={slide.transition}
                    onValueChange={(value) => handleTransitionChange(value as TransitionStyle)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ANIMATION_STYLES.map((style) => (
                        <SelectItem key={style.name} value={style.name}>
                          {style.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Transition Duration: {slide.transitionDuration}ms</Label>
                  <Slider
                    value={[slide.transitionDuration]}
                    onValueChange={([value]) => onUpdateSlide(slide.id, { transitionDuration: value })}
                    min={100}
                    max={2000}
                    step={100}
                  />
                </div>
              </TabsContent>
              
              {/* Style Tab - Enhanced text styling */}
              <TabsContent value="style" className="mt-0 space-y-4">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Text Shadow</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Shadow Color</Label>
                      <div className="flex gap-2">
                        <Input
                          type="color"
                          value={slide.textStyle.shadowColor || '#000000'}
                          onChange={(e) => handleTextStyleChange({ shadowColor: e.target.value })}
                          className="w-12 h-10 p-1"
                        />
                        <Input
                          value={slide.textStyle.shadowColor || '#000000'}
                          onChange={(e) => handleTextStyleChange({ shadowColor: e.target.value })}
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Blur: {slide.textStyle.shadowBlur || 4}px</Label>
                      <Slider
                        value={[slide.textStyle.shadowBlur || 4]}
                        onValueChange={([value]) => handleTextStyleChange({ shadowBlur: value })}
                        min={0}
                        max={50}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Text Border</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Border Color</Label>
                      <div className="flex gap-2">
                        <Input
                          type="color"
                          value={slide.textStyle.borderColor || '#ffffff'}
                          onChange={(e) => handleTextStyleChange({ borderColor: e.target.value })}
                          className="w-12 h-10 p-1"
                        />
                        <Input
                          value={slide.textStyle.borderColor || ''}
                          onChange={(e) => handleTextStyleChange({ borderColor: e.target.value })}
                          placeholder="Optional"
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Width: {slide.textStyle.borderWidth || 0}px</Label>
                      <Slider
                        value={[slide.textStyle.borderWidth || 0]}
                        onValueChange={([value]) => handleTextStyleChange({ borderWidth: value })}
                        min={0}
                        max={10}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Background</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Background Color</Label>
                      <Input
                        value={slide.textStyle.backgroundColor || ''}
                        onChange={(e) => handleTextStyleChange({ backgroundColor: e.target.value })}
                        placeholder="#000000 or rgba(...)"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Opacity: {(slide.textStyle.backgroundOpacity ?? 0.5) * 100}%</Label>
                      <Slider
                        value={[(slide.textStyle.backgroundOpacity ?? 0.5) * 100]}
                        onValueChange={([value]) => handleTextStyleChange({ backgroundOpacity: value / 100 })}
                        min={0}
                        max={100}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Letter Spacing: {slide.textStyle.letterSpacing || 0}px</Label>
                  <Slider
                    value={[slide.textStyle.letterSpacing || 0]}
                    onValueChange={([value]) => handleTextStyleChange({ letterSpacing: value })}
                    min={-5}
                    max={20}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Text Transform</Label>
                  <Select
                    value={slide.textStyle.textTransform || 'none'}
                    onValueChange={(value) => handleTextStyleChange({ textTransform: value as TextStyle['textTransform'] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="uppercase">UPPERCASE</SelectItem>
                      <SelectItem value="lowercase">lowercase</SelectItem>
                      <SelectItem value="capitalize">Capitalize</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>
              
              {/* Effects Tab */}
              <TabsContent value="effects" className="mt-0 space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Ken Burns Effect</Label>
                    <Button
                      variant={slide.kenBurns?.enabled ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleKenBurnsChange(!slide.kenBurns?.enabled)}
                    >
                      {slide.kenBurns?.enabled ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>
                  
                  {slide.kenBurns?.enabled && (
                    <div className="space-y-2">
                      <Label>Animation Type</Label>
                      <Select
                        value={slide.kenBurns.type}
                        onValueChange={(value) => handleKenBurnsChange(true, value as KenBurnsType)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {KEN_BURNS_OPTIONS.map((option) => (
                            <SelectItem key={option.type} value={option.type}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={onEditImage}
                  >
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Edit Image (Pan, Zoom, Crop)
                  </Button>
                </div>
              </TabsContent>
            </div>
          </ScrollArea>
          
          {/* Action buttons */}
          <div className="flex gap-2 mt-4 pt-4 border-t">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDuplicateSlide(slide.id)}
            >
              <Copy className="w-4 h-4 mr-1" />
              Duplicate
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                onDeleteSlide(slide.id);
                onOpenChange(false);
              }}
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Delete
            </Button>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
