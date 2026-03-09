'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { ZoomIn, ZoomOut, Move, RotateCw, RotateCcw, Check, Film } from 'lucide-react';
import type { Slide, ImageTransform, KenBurnsEffect, KenBurnsType } from '@/lib/slideshow/types';
import { KEN_BURNS_OPTIONS } from '@/lib/slideshow/types';
import { cn } from '@/lib/utils';

interface ImageEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slide: Slide | null;
  aspectRatio: string;
  onUpdateTransform: (transform: Partial<ImageTransform>) => void;
  onUpdateKenBurns: (kenBurns: Partial<KenBurnsEffect>) => void;
}

const defaultTransform: ImageTransform = {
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

function ImageEditorContent({
  slide,
  aspectRatio,
  onUpdateTransform,
  onUpdateKenBurns,
  onOpenChange,
}: Omit<ImageEditorProps, 'open'>) {
  const [localTransform, setLocalTransform] = useState<ImageTransform>(
    slide?.imageTransform || defaultTransform
  );
  const [localKenBurns, setLocalKenBurns] = useState<KenBurnsEffect>(
    slide?.kenBurns || defaultKenBurns
  );

  const handleApply = () => {
    onUpdateTransform(localTransform);
    onUpdateKenBurns(localKenBurns);
    onOpenChange(false);
  };

  const handleReset = () => {
    setLocalTransform(defaultTransform);
    setLocalKenBurns(defaultKenBurns);
  };

  const getPreviewStyle = (): React.CSSProperties => {
    const transform = localTransform;
    return {
      transform: `scale(${transform.scale}) translate(${transform.panX}%, ${transform.panY}%) rotate(${transform.rotation}deg)`,
      objectFit: transform.fit as 'cover' | 'contain' | 'fill',
    };
  };

  // Get aspect ratio class
  const getAspectClass = () => {
    switch (aspectRatio) {
      case '9:16':
        return 'aspect-[9/16]';
      case '1:1':
        return 'aspect-square';
      case '4:3':
        return 'aspect-[4/3]';
      default:
        return 'aspect-video';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
      {/* Preview */}
      <div className="space-y-4">
        <Card className="overflow-hidden">
          <div className={cn('bg-muted relative', getAspectClass())}>
            {slide?.imageUrl ? (
              <img
                src={slide.imageUrl}
                alt="Preview"
                className={cn(
                  'w-full h-full transition-all duration-300'
                )}
                style={getPreviewStyle()}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                No image
              </div>
            )}
          </div>
        </Card>

        {/* Quick actions */}
        <div className="flex gap-2 justify-center">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setLocalTransform(t => ({ ...t, scale: Math.max(0.5, t.scale - 0.1) }))}
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setLocalTransform(t => ({ ...t, scale: Math.min(3, t.scale + 0.1) }))}
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setLocalTransform(t => ({ ...t, rotation: t.rotation - 15 }))}
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setLocalTransform(t => ({ ...t, rotation: t.rotation + 15 }))}
          >
            <RotateCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-6">
        {/* Image Fit */}
        <div>
          <Label>Image Fit</Label>
          <Select
            value={localTransform.fit}
            onValueChange={(value) => setLocalTransform(t => ({ ...t, fit: value as ImageTransform['fit'] }))}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cover">Cover (Fill)</SelectItem>
              <SelectItem value="contain">Contain (Fit)</SelectItem>
              <SelectItem value="fill">Stretch</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Scale */}
        <div>
          <div className="flex items-center justify-between">
            <Label>Scale</Label>
            <span className="text-sm text-muted-foreground">{(localTransform.scale * 100).toFixed(0)}%</span>
          </div>
          <Slider
            value={[localTransform.scale]}
            onValueChange={([value]) => setLocalTransform(t => ({ ...t, scale: value }))}
            min={0.5}
            max={3}
            step={0.1}
            className="mt-2"
          />
        </div>

        {/* Pan X */}
        <div>
          <div className="flex items-center justify-between">
            <Label>Pan Horizontal</Label>
            <span className="text-sm text-muted-foreground">{localTransform.panX}%</span>
          </div>
          <Slider
            value={[localTransform.panX]}
            onValueChange={([value]) => setLocalTransform(t => ({ ...t, panX: value }))}
            min={-50}
            max={50}
            step={1}
            className="mt-2"
          />
        </div>

        {/* Pan Y */}
        <div>
          <div className="flex items-center justify-between">
            <Label>Pan Vertical</Label>
            <span className="text-sm text-muted-foreground">{localTransform.panY}%</span>
          </div>
          <Slider
            value={[localTransform.panY]}
            onValueChange={([value]) => setLocalTransform(t => ({ ...t, panY: value }))}
            min={-50}
            max={50}
            step={1}
            className="mt-2"
          />
        </div>

        {/* Rotation */}
        <div>
          <div className="flex items-center justify-between">
            <Label>Rotation</Label>
            <span className="text-sm text-muted-foreground">{localTransform.rotation}°</span>
          </div>
          <Slider
            value={[localTransform.rotation]}
            onValueChange={([value]) => setLocalTransform(t => ({ ...t, rotation: value }))}
            min={-180}
            max={180}
            step={1}
            className="mt-2"
          />
        </div>

        {/* Ken Burns Effect */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4" />
              <Label className="mb-0">Ken Burns Effect</Label>
            </div>
            <Switch
              checked={localKenBurns.enabled}
              onCheckedChange={(checked) => setLocalKenBurns(k => ({ ...k, enabled: checked }))}
            />
          </div>

          {localKenBurns.enabled && (
            <div className="space-y-4">
              <div>
                <Label>Animation Type</Label>
                <Select
                  value={localKenBurns.type}
                  onValueChange={(value) => setLocalKenBurns(k => ({ ...k, type: value as KenBurnsType }))}
                >
                  <SelectTrigger className="mt-1.5">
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

              <div>
                <div className="flex items-center justify-between">
                  <Label>Intensity</Label>
                  <span className="text-sm text-muted-foreground">{localKenBurns.intensity}</span>
                </div>
                <Slider
                  value={[localKenBurns.intensity]}
                  onValueChange={([value]) => setLocalKenBurns(k => ({ ...k, intensity: value }))}
                  min={1}
                  max={10}
                  step={1}
                  className="mt-2"
                />
              </div>
            </div>
          )}
        </Card>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1">
            <Check className="w-4 h-4 mr-2" />
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ImageEditor({
  open,
  onOpenChange,
  slide,
  aspectRatio,
  onUpdateTransform,
  onUpdateKenBurns,
}: ImageEditorProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Move className="w-5 h-5" />
            Edit Image
          </DialogTitle>
        </DialogHeader>

        {/* Use key to reset state when slide changes */}
        <ImageEditorContent
          key={slide?.id || 'no-slide'}
          slide={slide}
          aspectRatio={aspectRatio}
          onUpdateTransform={onUpdateTransform}
          onUpdateKenBurns={onUpdateKenBurns}
          onOpenChange={onOpenChange}
        />
      </DialogContent>
    </Dialog>
  );
}
