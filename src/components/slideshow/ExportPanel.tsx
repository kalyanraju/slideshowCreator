'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Download, Loader2, CheckCircle, AlertCircle, FileVideo } from 'lucide-react';
import type { ExportSettings, ExportProgress, Slide } from '@/lib/slideshow/types';
import { exportVideo } from '@/lib/slideshow/ffmpeg';

interface ExportPanelProps {
  slides: Slide[];
  settings: ExportSettings;
  onUpdateSettings: (settings: Partial<ExportSettings>) => void;
}

export function ExportPanel({ slides, settings, onUpdateSettings }: ExportPanelProps) {
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (slides.length === 0) return;
    
    setIsExporting(true);
    setVideoBlob(null);
    
    try {
      const blob = await exportVideo(slides, settings, setProgress);
      setVideoBlob(blob);
    } catch (error) {
      console.error('Export error:', error);
      setProgress({
        stage: 'error',
        progress: 0,
        currentSlide: 0,
        totalSlides: slides.length,
        message: 'Export failed. Please try again.',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownload = () => {
    if (!videoBlob) return;
    
    const url = URL.createObjectURL(videoBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `slideshow-${Date.now()}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const canExport = slides.length > 0 && !isExporting;

  const stageLabels: Record<string, string> = {
    preparing: 'Preparing',
    rendering: 'Rendering Frames',
    encoding: 'Encoding Video',
    finalizing: 'Finalizing',
    complete: 'Complete',
    error: 'Error',
  };

  const stageIcons: Record<string, React.ReactNode> = {
    preparing: <Loader2 className="w-4 h-4 animate-spin" />,
    rendering: <Loader2 className="w-4 h-4 animate-spin" />,
    encoding: <Loader2 className="w-4 h-4 animate-spin" />,
    finalizing: <Loader2 className="w-4 h-4 animate-spin" />,
    complete: <CheckCircle className="w-4 h-4 text-green-500" />,
    error: <AlertCircle className="w-4 h-4 text-destructive" />,
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileVideo className="w-5 h-5" />
          Export Video
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Resolution */}
        <div>
          <Label>Resolution</Label>
          <Select
            value={settings.resolution}
            onValueChange={(value) => onUpdateSettings({ resolution: value as ExportSettings['resolution'] })}
            disabled={isExporting}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="480p">480p (854x480)</SelectItem>
              <SelectItem value="720p">720p (1280x720)</SelectItem>
              <SelectItem value="1080p">1080p (1920x1080)</SelectItem>
              <SelectItem value="4k">4K (3840x2160)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Quality */}
        <div>
          <Label>Quality</Label>
          <Select
            value={settings.quality}
            onValueChange={(value) => onUpdateSettings({ quality: value as ExportSettings['quality'] })}
            disabled={isExporting}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low (Smaller file)</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High (Best quality)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Aspect Ratio */}
        <div>
          <Label>Aspect Ratio</Label>
          <Select
            value={settings.aspectRatio}
            onValueChange={(value) => onUpdateSettings({ aspectRatio: value as ExportSettings['aspectRatio'] })}
            disabled={isExporting}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
              <SelectItem value="9:16">9:16 (Portrait/Shorts)</SelectItem>
              <SelectItem value="1:1">1:1 (Square)</SelectItem>
              <SelectItem value="4:3">4:3 (Standard)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Frame Rate */}
        <div>
          <Label>Frame Rate</Label>
          <Select
            value={settings.fps.toString()}
            onValueChange={(value) => onUpdateSettings({ fps: parseInt(value) })}
            disabled={isExporting}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24">24 FPS</SelectItem>
              <SelectItem value="30">30 FPS</SelectItem>
              <SelectItem value="60">60 FPS</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Progress */}
        {progress && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                {stageIcons[progress.stage]}
                <span>{stageLabels[progress.stage]}</span>
              </div>
              <Badge variant="outline">{progress.progress}%</Badge>
            </div>
            <Progress value={progress.progress} />
            <p className="text-xs text-muted-foreground">{progress.message}</p>
          </div>
        )}

        {/* Export Button */}
        {!videoBlob ? (
          <Button
            className="w-full"
            onClick={handleExport}
            disabled={!canExport}
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <FileVideo className="w-4 h-4 mr-2" />
                Export to MP4
              </>
            )}
          </Button>
        ) : (
          <Button className="w-full" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download Video
          </Button>
        )}

        {/* Video info */}
        {videoBlob && (
          <div className="text-center text-sm text-muted-foreground">
            <p>Video size: {(videoBlob.size / (1024 * 1024)).toFixed(2)} MB</p>
            <Button
              variant="link"
              size="sm"
              onClick={() => {
                setVideoBlob(null);
                setProgress(null);
              }}
            >
              Export another
            </Button>
          </div>
        )}

        {/* Slide count warning */}
        {slides.length === 0 && (
          <p className="text-sm text-muted-foreground text-center">
            Add at least one slide to export
          </p>
        )}
      </CardContent>
    </Card>
  );
}
