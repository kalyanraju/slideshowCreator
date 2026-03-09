'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Monitor, Smartphone, Square, RectangleHorizontal } from 'lucide-react';
import type { AspectRatio } from '@/lib/slideshow/types';
import { ASPECT_RATIOS } from '@/lib/slideshow/types';

interface AspectRatioSelectorProps {
  value: AspectRatio;
  onChange: (ratio: AspectRatio) => void;
  disabled?: boolean;
}

const aspectRatioIcons: Record<AspectRatio, React.ReactNode> = {
  '16:9': <Monitor className="w-5 h-5" />,
  '9:16': <Smartphone className="w-5 h-5" />,
  '1:1': <Square className="w-5 h-5" />,
  '4:3': <RectangleHorizontal className="w-5 h-5" />,
};

const aspectRatioLabels: Record<AspectRatio, { label: string; sublabel: string }> = {
  '16:9': { label: 'Landscape', sublabel: 'YouTube, TV' },
  '9:16': { label: 'Portrait', sublabel: 'TikTok, Reels' },
  '1:1': { label: 'Square', sublabel: 'Instagram Feed' },
  '4:3': { label: 'Standard', sublabel: 'Classic TV' },
};

export function AspectRatioSelector({ value, onChange, disabled }: AspectRatioSelectorProps) {
  const ratios: AspectRatio[] = ['16:9', '9:16', '1:1', '4:3'];

  return (
    <div className="grid grid-cols-4 gap-2">
      {ratios.map((ratio) => (
        <Card
          key={ratio}
          className={cn(
            'cursor-pointer p-3 text-center transition-all duration-200',
            value === ratio 
              ? 'ring-2 ring-primary bg-primary/5' 
              : 'hover:bg-muted/50',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
          onClick={() => !disabled && onChange(ratio)}
        >
          <div className={cn(
            'mx-auto mb-2 flex items-center justify-center',
            value === ratio ? 'text-primary' : 'text-muted-foreground'
          )}>
            {aspectRatioIcons[ratio]}
          </div>
          <div className="font-medium text-sm">{ratio}</div>
          <div className="text-xs text-muted-foreground">
            {aspectRatioLabels[ratio].label}
          </div>
        </Card>
      ))}
    </div>
  );
}
