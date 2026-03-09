'use client';

import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, GripVertical, Trash2, Image as ImageIcon, ChevronLeft, ChevronRight, ArrowUp, ArrowDown, ZoomIn, ZoomOut, RotateCw, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Slide, TransitionStyle } from '@/lib/slideshow/types';
import { TransitionPicker } from './TransitionPicker';

interface TimelineProps {
  slides: Slide[];
  selectedSlideId: string | null;
  onSelectSlide: (id: string) => void;
  onReorderSlides: (fromIndex: number, toIndex: number) => void;
  onAddSlide: () => void;
  onRemoveSlide: (id: string) => void;
  onSetTransition: (id: string, transition: TransitionStyle) => void;
  onEditImage: (id: string) => void;
}

// Transition icons
const transitionIcons: Record<string, React.ReactNode> = {
  fade: <div className="w-3 h-3 rounded-full bg-white/70" />,
  dissolve: <div className="w-3 h-3 rounded-full bg-white/50" />,
  slideLeft: <ChevronLeft className="w-3 h-3" />,
  slideRight: <ChevronRight className="w-3 h-3" />,
  slideUp: <ArrowUp className="w-3 h-3" />,
  slideDown: <ArrowDown className="w-3 h-3" />,
  wipeLeft: <div className="w-3 h-0.5 bg-white" />,
  wipeRight: <div className="w-3 h-0.5 bg-white" />,
  wipeUp: <div className="w-0.5 h-3 bg-white" />,
  wipeDown: <div className="w-0.5 h-3 bg-white" />,
  zoomIn: <ZoomIn className="w-3 h-3" />,
  zoomOut: <ZoomOut className="w-3 h-3" />,
  flipX: <div className="w-3 h-2 border border-white rounded-sm" />,
  flipY: <div className="w-2 h-3 border border-white rounded-sm" />,
  rotate: <RotateCw className="w-3 h-3" />,
  pulse: <Sparkles className="w-3 h-3" />,
  bounce: <div className="w-2 h-2 rounded-full bg-white" />,
  swing: <div className="w-3 h-0.5 bg-white rotate-12" />,
  rubberBand: <div className="w-3 h-1.5 bg-white rounded-full" />,
  jello: <div className="w-3 h-3 bg-white/50 rounded" />,
  heartBeat: <span className="text-[10px]">♥</span>,
};

interface SortableSlideProps {
  slide: Slide;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onEditImage: () => void;
}

function SortableSlide({ slide, index, isSelected, onSelect, onRemove, onEditImage }: SortableSlideProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: slide.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1 : 'auto',
  };

  return (
    <div ref={setNodeRef} style={style} className="relative">
      <Card
        className={cn(
          'relative overflow-hidden cursor-pointer transition-all duration-200 group w-32 shrink-0',
          isSelected
            ? 'ring-2 ring-primary ring-offset-2 ring-offset-background'
            : 'hover:shadow-lg',
          isDragging && 'shadow-xl opacity-80'
        )}
        onClick={onSelect}
      >
        <div className="w-32 h-20 relative bg-muted">
          {slide.imageUrl ? (
            <img
              src={slide.imageUrl}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
              <ImageIcon className="w-6 h-6" />
            </div>
          )}
          
          {/* Slide number */}
          <div className="absolute top-1 left-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded z-10">
            {index + 1}
          </div>
          
          {/* Duration badge */}
          <div className="absolute top-1 right-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded z-10">
            {slide.duration}s
          </div>

          {/* Ken Burns indicator */}
          {slide.kenBurns?.enabled && (
            <div className="absolute top-1 left-8 bg-purple-500 text-white text-[8px] px-1 py-0.5 rounded flex items-center gap-0.5 z-10">
              <Sparkles className="w-2 h-2" />
              KB
            </div>
          )}
          
          {/* Image edit button */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute bottom-1 right-1 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            onClick={(e) => {
              e.stopPropagation();
              onEditImage();
            }}
          >
            <ImageIcon className="w-3 h-3" />
          </Button>

          {/* Delete button */}
          <Button
            variant="destructive"
            size="icon"
            className="absolute bottom-1 left-1 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
        
        {/* Drag handle overlay */}
        <div
          {...attributes}
          {...listeners}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        />
      </Card>
    </div>
  );
}

export function Timeline({
  slides,
  selectedSlideId,
  onSelectSlide,
  onReorderSlides,
  onAddSlide,
  onRemoveSlide,
  onSetTransition,
  onEditImage,
}: TimelineProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = slides.findIndex((s) => s.id === active.id);
      const newIndex = slides.findIndex((s) => s.id === over.id);
      onReorderSlides(oldIndex, newIndex);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Timeline</h3>
        <Button size="sm" onClick={onAddSlide}>
          <Plus className="w-4 h-4 mr-1" />
          Add Slide
        </Button>
      </div>

      {slides.length === 0 ? (
        <Card className="p-8 text-center text-muted-foreground">
          <p className="mb-2">No slides yet</p>
          <p className="text-sm">Click &quot;Add Slide&quot; to get started</p>
        </Card>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={slides.map((s) => s.id)} strategy={rectSortingStrategy}>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {slides.map((slide, index) => (
                <React.Fragment key={slide.id}>
                  <SortableSlide
                    slide={slide}
                    index={index}
                    isSelected={selectedSlideId === slide.id}
                    onSelect={() => onSelectSlide(slide.id)}
                    onRemove={() => onRemoveSlide(slide.id)}
                    onEditImage={() => onEditImage(slide.id)}
                  />
                  
                  {/* Transition indicator between slides */}
                  {index < slides.length - 1 && (
                    <TransitionPicker
                      currentTransition={slides[index + 1].transition}
                      onSelectTransition={(transition) => 
                        onSetTransition(slides[index + 1].id, transition)
                      }
                    >
                      <div className="w-8 h-8 rounded-full bg-muted border-2 border-dashed border-muted-foreground/30 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/10 transition-colors shrink-0">
                        <span className="text-muted-foreground">
                          {transitionIcons[slides[index + 1].transition] || (
                            <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                          )}
                        </span>
                      </div>
                    </TransitionPicker>
                  )}
                </React.Fragment>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
