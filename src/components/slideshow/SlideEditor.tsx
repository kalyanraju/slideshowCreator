'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Trash2, Copy } from 'lucide-react';
import type { Slide, TransitionStyle } from '@/lib/slideshow/types';
import { StyleGallery } from './StyleGallery';

interface SlideEditorProps {
  slide: Slide | null;
  onUpdateSlide: (id: string, updates: Partial<Slide>) => void;
  onDeleteSlide: (id: string) => void;
  onDuplicateSlide: (id: string) => void;
}

export function SlideEditor({ slide, onUpdateSlide, onDeleteSlide, onDuplicateSlide }: SlideEditorProps) {
  if (!slide) {
    return (
      <Card className="h-full flex items-center justify-center">
        <div className="text-center text-muted-foreground p-8">
          <p className="text-lg font-medium mb-2">No Slide Selected</p>
          <p className="text-sm">Select a slide from the timeline to edit its properties</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Edit Slide</h3>
        <div className="flex gap-2">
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
            onClick={() => onDeleteSlide(slide.id)}
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Delete
          </Button>
        </div>
      </div>

      {/* Text Content */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Text Overlay</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="text">Text Content</Label>
            <Textarea
              id="text"
              value={slide.text}
              onChange={(e) => onUpdateSlide(slide.id, { text: e.target.value })}
              placeholder="Enter overlay text..."
              rows={2}
              className="mt-1.5"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fontSize">Font Size</Label>
              <Slider
                id="fontSize"
                value={[slide.textStyle.fontSize]}
                onValueChange={([value]) =>
                  onUpdateSlide(slide.id, {
                    textStyle: { ...slide.textStyle, fontSize: value },
                  })
                }
                min={12}
                max={72}
                step={1}
                className="mt-2"
              />
              <span className="text-xs text-muted-foreground">{slide.textStyle.fontSize}px</span>
            </div>

            <div>
              <Label htmlFor="textColor">Text Color</Label>
              <Input
                id="textColor"
                type="color"
                value={slide.textStyle.color}
                onChange={(e) =>
                  onUpdateSlide(slide.id, {
                    textStyle: { ...slide.textStyle, color: e.target.value },
                  })
                }
                className="mt-1.5 h-9"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fontWeight">Font Weight</Label>
              <Select
                value={slide.textStyle.fontWeight}
                onValueChange={(value) =>
                  onUpdateSlide(slide.id, {
                    textStyle: { ...slide.textStyle, fontWeight: value as 'light' | 'normal' | 'bold' },
                  })
                }
              >
                <SelectTrigger id="fontWeight" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="bold">Bold</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="textPosition">Position</Label>
              <Select
                value={slide.textStyle.position}
                onValueChange={(value) =>
                  onUpdateSlide(slide.id, {
                    textStyle: { ...slide.textStyle, position: value as 'top' | 'center' | 'bottom' },
                  })
                }
              >
                <SelectTrigger id="textPosition" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="top">Top</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="bottom">Bottom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timing */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Timing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="duration">Slide Duration (seconds)</Label>
            <Slider
              id="duration"
              value={[slide.duration]}
              onValueChange={([value]) => onUpdateSlide(slide.id, { duration: value })}
              min={1}
              max={10}
              step={0.5}
              className="mt-2"
            />
            <span className="text-xs text-muted-foreground">{slide.duration}s</span>
          </div>

          <div>
            <Label htmlFor="transitionDuration">Transition Duration (ms)</Label>
            <Slider
              id="transitionDuration"
              value={[slide.transitionDuration]}
              onValueChange={([value]) => onUpdateSlide(slide.id, { transitionDuration: value })}
              min={200}
              max={2000}
              step={100}
              className="mt-2"
            />
            <span className="text-xs text-muted-foreground">{slide.transitionDuration}ms</span>
          </div>
        </CardContent>
      </Card>

      {/* Animation Style */}
      <Card>
        <CardContent className="pt-4">
          <StyleGallery
            selectedStyle={slide.transition}
            onSelectStyle={(style) => onUpdateSlide(slide.id, { transition: style })}
          />
        </CardContent>
      </Card>
    </div>
  );
}
