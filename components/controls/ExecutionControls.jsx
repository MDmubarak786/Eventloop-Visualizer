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
    <div className="border-t bg-background p-4">
      <div className="flex items-center gap-4 max-w-7xl mx-auto">
        {/* Main Controls */}
        <div className="flex items-center gap-2">
          <Button
            onClick={onRun}
            disabled={isRunning}
            className="gap-2"
          >
            <Play className="h-4 w-4" />
            Run
          </Button>

          <Button
            onClick={handlePauseResume}
            disabled={!isRunning}
            variant="outline"
            className="gap-2"
          >
            <Pause className="h-4 w-4" />
            {isPaused ? 'Resume' : 'Pause'}
          </Button>

          <Button
            onClick={onReset}
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>

        <Separator orientation="vertical" className="h-8" />

        {/* Speed Control */}
        <div className="flex items-center gap-3 flex-1 max-w-xs">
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

        <Separator orientation="vertical" className="h-8" />

        {/* Examples Button */}
        <Button
          onClick={onOpenExamples}
          variant="outline"
          className="gap-2 ml-auto"
        >
          <BookOpen className="h-4 w-4" />
          Examples
        </Button>
      </div>
    </div>
  );
};

export default ExecutionControls;