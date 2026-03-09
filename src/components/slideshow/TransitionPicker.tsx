'use client';

import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, ArrowUp, ArrowDown, ZoomIn, ZoomOut, RotateCw, Sparkles } from 'lucide-react';
import type { TransitionStyle } from '@/lib/slideshow/types';
import { ANIMATION_STYLES } from '@/lib/slideshow/types';

interface TransitionPickerProps {
  currentTransition: TransitionStyle;
  onSelectTransition: (transition: TransitionStyle) => void;
  children: React.ReactNode;
}

const transitionIcons: Record<string, React.ReactNode> = {
  fade: <div className="w-4 h-4 rounded-full bg-current opacity-50" />,
  dissolve: <div className="w-4 h-4 rounded-full bg-current opacity-30" />,
  slideLeft: <ChevronLeft className="w-4 h-4" />,
  slideRight: <ChevronRight className="w-4 h-4" />,
  slideUp: <ArrowUp className="w-4 h-4" />,
  slideDown: <ArrowDown className="w-4 h-4" />,
  wipeLeft: <div className="w-4 h-0.5 bg-current" />,
  wipeRight: <div className="w-4 h-0.5 bg-current" />,
  wipeUp: <div className="w-0.5 h-4 bg-current" />,
  wipeDown: <div className="w-0.5 h-4 bg-current" />,
  zoomIn: <ZoomIn className="w-4 h-4" />,
  zoomOut: <ZoomOut className="w-4 h-4" />,
  flipX: <div className="w-4 h-3 border border-current rounded-sm" />,
  flipY: <div className="w-3 h-4 border border-current rounded-sm" />,
  rotate: <RotateCw className="w-4 h-4" />,
  pulse: <Sparkles className="w-4 h-4" />,
  bounce: <div className="w-3 h-3 rounded-full bg-current animate-bounce" />,
  swing: <div className="w-4 h-1 bg-current rotate-12" />,
  rubberBand: <div className="w-4 h-2 bg-current rounded-full" />,
  jello: <div className="w-4 h-4 bg-current/50 rounded" />,
  heartBeat: <div className="w-4 h-4 text-red-500">♥</div>,
};

const categoryLabels: Record<string, string> = {
  basic: 'Basic',
  wipe: 'Wipe',
  transform: 'Transform',
  '3d': '3D Effects',
  attention: 'Attention',
};

export function TransitionPicker({
  currentTransition,
  onSelectTransition,
  children,
}: TransitionPickerProps) {
  const [open, setOpen] = React.useState(false);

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
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {children}
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="center">
        <div className="p-3 border-b">
          <h4 className="font-medium text-sm">Select Transition</h4>
          <p className="text-xs text-muted-foreground">
            Choose how slides transition
          </p>
        </div>
        <ScrollArea className="h-[300px]">
          <div className="p-3 space-y-4">
            {Object.entries(categories).map(([category, styles]) => (
              <div key={category}>
                <Badge variant="outline" className="mb-2">
                  {categoryLabels[category]}
                </Badge>
                <div className="grid grid-cols-3 gap-2">
                  {styles.map((style) => (
                    <Card
                      key={style.name}
                      className={cn(
                        'p-2 cursor-pointer text-center transition-all duration-200',
                        currentTransition === style.name
                          ? 'ring-2 ring-primary bg-primary/5'
                          : 'hover:bg-muted/50'
                      )}
                      onClick={() => {
                        onSelectTransition(style.name as TransitionStyle);
                        setOpen(false);
                      }}
                    >
                      <div className={cn(
                        'mx-auto mb-1 flex items-center justify-center',
                        currentTransition === style.name 
                          ? 'text-primary' 
                          : 'text-muted-foreground'
                      )}>
                        {transitionIcons[style.name] || <div className="w-4 h-4" />}
                      </div>
                      <span className="text-xs font-medium">{style.label}</span>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
