'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Film, Sparkles, Wand2 } from 'lucide-react';
import type { SlideshowTemplate, AspectRatio } from '@/lib/slideshow/types';
import { getTemplatesByAspectRatio, getAllTemplates } from '@/lib/slideshow/templates';

interface TemplateSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  aspectRatio: AspectRatio;
  selectedTemplateId: string | null;
  onSelectTemplate: (template: SlideshowTemplate) => void;
}

const categoryColors: Record<string, string> = {
  modern: 'bg-blue-500/20 text-blue-600',
  classic: 'bg-amber-500/20 text-amber-600',
  creative: 'bg-purple-500/20 text-purple-600',
  minimal: 'bg-gray-500/20 text-gray-600',
  cinematic: 'bg-red-500/20 text-red-600',
  corporate: 'bg-green-500/20 text-green-600',
};

// Generate a gradient thumbnail for templates
const getTemplateThumbnail = (template: SlideshowTemplate) => {
  const gradients: Record<string, string> = {
    cinematic: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    modern: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    classic: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    minimal: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
    creative: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    corporate: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  };
  return gradients[template.category] || gradients.modern;
};

export function TemplateSelector({
  open,
  onOpenChange,
  aspectRatio,
  selectedTemplateId,
  onSelectTemplate,
}: TemplateSelectorProps) {
  const templates = getTemplatesByAspectRatio(aspectRatio);
  const [activeCategory, setActiveCategory] = React.useState<string>('all');

  const categories = ['all', 'modern', 'classic', 'creative', 'minimal', 'cinematic'];
  
  const filteredTemplates = activeCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === activeCategory);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-purple-500" />
            Choose a Template
          </DialogTitle>
          <DialogDescription>
            Select a template to apply preset styles, transitions, and Ken Burns effects to your slideshow.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mt-4">
          <TabsList className="w-full justify-start flex-wrap h-auto gap-1">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat} className="capitalize">
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <ScrollArea className="h-[500px] pr-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
            {filteredTemplates.map((template) => (
              <Card
                key={template.id}
                className={cn(
                  'cursor-pointer overflow-hidden transition-all duration-200 hover:shadow-lg',
                  selectedTemplateId === template.id 
                    ? 'ring-2 ring-primary ring-offset-2' 
                    : 'hover:scale-[1.02]'
                )}
                onClick={() => {
                  onSelectTemplate(template);
                  onOpenChange(false);
                }}
              >
                {/* Thumbnail */}
                <div 
                  className="aspect-video relative"
                  style={{ background: getTemplateThumbnail(template) }}
                >
                  {template.defaultKenBurns !== 'none' && (
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="text-xs bg-black/50 text-white">
                        <Film className="w-3 h-3 mr-1" />
                        Ken Burns
                      </Badge>
                    </div>
                  )}
                  <div className="absolute bottom-2 left-2">
                    <Badge className={cn('text-xs', categoryColors[template.category])}>
                      {template.category}
                    </Badge>
                  </div>
                </div>
                
                {/* Info */}
                <div className="p-3">
                  <h4 className="font-medium text-sm truncate">{template.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {template.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
