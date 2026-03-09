'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Sparkles, Zap, Palette, Download } from 'lucide-react';

interface WelcomeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLoadDemo: () => void;
}

export function WelcomeDialog({ open, onOpenChange, onLoadDemo }: WelcomeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            Welcome to Slideshow Creator
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            Create stunning slideshow videos with beautiful CSS3 animations, all in your browser.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                <Palette className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="font-medium text-sm">16 Animations</p>
                <p className="text-xs text-muted-foreground">Fade, flip, zoom, bounce & more</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Real-time Preview</p>
                <p className="text-xs text-muted-foreground">See changes instantly</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                <Download className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="font-medium text-sm">MP4 Export</p>
                <p className="text-xs text-muted-foreground">Up to 4K resolution</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
                <Play className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Browser-based</p>
                <p className="text-xs text-muted-foreground">No server needed</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            <Badge variant="secondary">CSS3 Animations</Badge>
            <Badge variant="secondary">FFmpeg.wasm</Badge>
            <Badge variant="secondary">Canvas Rendering</Badge>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="w-full sm:w-auto">
            Start Fresh
          </Button>
          <Button onClick={onLoadDemo} className="w-full sm:w-auto gap-2">
            <Play className="w-4 h-4" />
            Load Demo Project
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
