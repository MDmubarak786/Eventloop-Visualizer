'use client';

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw, BookOpen } from 'lucide-react';
import useVisualizerStore from '@/lib/store';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

const ExecutionControls = ({ onRun, onReset, onOpenExamples }) => {
  const isRunning = useVisualizerStore((state) => state.isRunning);
  const isPaused = useVisualizerStore((state) => state.isPaused);
  const speed = useVisualizerStore((state) => state.speed);
  const setSpeed = useVisualizerStore((state) => state.setSpeed);
  const setIsPaused = useVisualizerStore((state) => state.setIsPaused);

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="border-t bg-background p-3 md:p-4">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4 max-w-7xl mx-auto">
        {/* Main Controls */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <Button
            onClick={onRun}
            disabled={isRunning}
            className="gap-2 flex-1 sm:flex-none"
            size="sm"
          >
            <Play className="h-4 w-4" />
            <span className="hidden sm:inline">Run</span>
          </Button>

          <Button
            onClick={handlePauseResume}
            disabled={!isRunning}
            variant="outline"
            className="gap-2 flex-1 sm:flex-none"
            size="sm"
          >
            <Pause className="h-4 w-4" />
            <span className="hidden sm:inline">{isPaused ? 'Resume' : 'Pause'}</span>
          </Button>

          <Button
            onClick={onReset}
            variant="outline"
            className="gap-2 flex-1 sm:flex-none"
            size="sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="hidden sm:inline">Reset</span>
          </Button>
        </div>

        <Separator orientation="vertical" className="h-8 hidden sm:block" />

        {/* Speed Control */}
        <div className="flex items-center gap-3 flex-1 max-w-full sm:max-w-xs">
          <span className="text-sm font-medium whitespace-nowrap">Speed:</span>
          <Slider
            value={[speed]}
            onValueChange={(value) => setSpeed(value[0])}
            min={0.5}
            max={3}
            step={0.5}
            className="flex-1"
          />
          <Badge variant="secondary" className="min-w-[3rem] justify-center">
            {speed}x
          </Badge>
        </div>

        <Separator orientation="vertical" className="h-8 hidden sm:block" />

        {/* Examples Button */}
        <Button
          onClick={onOpenExamples}
          variant="outline"
          className="gap-2 w-full sm:w-auto sm:ml-auto"
          size="sm"
        >
          <BookOpen className="h-4 w-4" />
          Examples
        </Button>
      </div>
    </div>
  );
};

export default ExecutionControls;