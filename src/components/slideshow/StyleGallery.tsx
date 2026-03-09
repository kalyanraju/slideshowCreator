'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ANIMATION_STYLES, type TransitionStyle } from '@/lib/slideshow/types';

interface StyleGalleryProps {
  selectedStyle: TransitionStyle;
  onSelectStyle: (style: TransitionStyle) => void;
}

const categoryLabels: Record<string, string> = {
  basic: 'Basic',
  transform: 'Transform',
  '3d': '3D Effects',
  attention: 'Attention',
};

const categoryColors: Record<string, string> = {
  basic: 'bg-emerald-500/20 text-emerald-600 border-emerald-500/30',
  transform: 'bg-purple-500/20 text-purple-600 border-purple-500/30',
  '3d': 'bg-blue-500/20 text-blue-600 border-blue-500/30',
  attention: 'bg-amber-500/20 text-amber-600 border-amber-500/30',
};

export function StyleGallery({ selectedStyle, onSelectStyle }: StyleGalleryProps) {
  const categories = React.useMemo(() => {
    const cats: Record<string, typeof ANIMATION_STYLES> = {};
    ANIMATION_STYLES.forEach((style) => {
      if (!cats[style.category]) {
        cats[style.category] = [];
      }
      cats[style.category].push(style);
    });
    return cats;
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Animation Styles</h3>
        <Badge variant="outline">{ANIMATION_STYLES.length} styles</Badge>
      </div>

      {Object.entries(categories).map(([category, styles]) => (
        <div key={category} className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge className={cn('text-xs', categoryColors[category])}>
              {categoryLabels[category]}
            </Badge>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {styles.map((style) => (
              <Card
                key={style.name}
                className={cn(
                  'p-3 cursor-pointer transition-all duration-200 hover:shadow-md',
                  selectedStyle === style.name
                    ? 'ring-2 ring-primary border-primary bg-primary/5'
                    : 'hover:bg-muted/50'
                )}
                onClick={() => onSelectStyle(style.name as TransitionStyle)}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{style.label}</span>
                  {selectedStyle === style.name && (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {style.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
