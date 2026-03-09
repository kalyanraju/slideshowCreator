'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Monitor, Smartphone, Square, RectangleHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AspectRatio } from '@/lib/slideshow/types';

interface AspectRatioDropdownProps {
  value: AspectRatio;
  onChange: (ratio: AspectRatio) => void;
  disabled?: boolean;
}

const aspectRatioIcons: Record<AspectRatio, React.ReactNode> = {
  '16:9': <Monitor className="w-4 h-4" />,
  '9:16': <Smartphone className="w-4 h-4" />,
  '1:1': <Square className="w-4 h-4" />,
  '4:3': <RectangleHorizontal className="w-4 h-4" />,
};

const aspectRatioLabels: Record<AspectRatio, { label: string; sublabel: string }> = {
  '16:9': { label: 'Landscape', sublabel: 'YouTube, TV' },
  '9:16': { label: 'Portrait', sublabel: 'TikTok, Reels' },
  '1:1': { label: 'Square', sublabel: 'Instagram Feed' },
  '4:3': { label: 'Standard', sublabel: 'Classic TV' },
};

export function AspectRatioDropdown({ value, onChange, disabled }: AspectRatioDropdownProps) {
  const ratios: AspectRatio[] = ['16:9', '9:16', '1:1', '4:3'];
  const currentLabel = aspectRatioLabels[value];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="gap-2 min-w-[140px]"
          disabled={disabled}
        >
          {aspectRatioIcons[value]}
          <span className="flex-1 text-left">{value}</span>
          <span className="text-xs text-muted-foreground">{currentLabel.label}</span>
          <ChevronDown className="w-3 h-3 ml-1" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        {ratios.map((ratio) => (
          <DropdownMenuItem
            key={ratio}
            onClick={() => onChange(ratio)}
            className={cn(
              'flex items-center gap-3 cursor-pointer',
              value === ratio && 'bg-primary/10'
            )}
          >
            <span className={cn(value === ratio ? 'text-primary' : 'text-muted-foreground')}>
              {aspectRatioIcons[ratio]}
            </span>
            <div className="flex-1">
              <div className="font-medium">{ratio}</div>
              <div className="text-xs text-muted-foreground">{aspectRatioLabels[ratio].label}</div>
            </div>
            {value === ratio && (
              <div className="w-2 h-2 rounded-full bg-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
