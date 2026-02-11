'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { RefreshCw, Activity } from 'lucide-react';
import useVisualizerStore from '@/lib/store';

const EventLoopIndicator = () => {
  const eventLoopPhase = useVisualizerStore((state) => state.eventLoopPhase);
  const loopIteration = useVisualizerStore((state) => state.loopIteration);
  const isRunning = useVisualizerStore((state) => state.isRunning);

  const getPhaseInfo = (phase) => {
    switch (phase) {
      case 'checking-stack':
        return { label: 'Checking Call Stack', color: 'bg-blue-500' };
      case 'processing-microtasks':
        return { label: 'Processing Microtasks', color: 'bg-green-500' };
      case 'processing-tasks':
        return { label: 'Processing Tasks', color: 'bg-purple-500' };
      case 'idle':
      default:
        return { label: 'Idle', color: 'bg-gray-400' };
    }
  };

  const phaseInfo = getPhaseInfo(eventLoopPhase);

  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: isRunning && eventLoopPhase !== 'idle' ? 360 : 0 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <RefreshCw className="h-8 w-8 text-primary" />
            </motion.div>
            <div className="text-center">
              <h3 className="text-lg font-semibold">Event Loop</h3>
              <p className="text-sm text-muted-foreground">Iteration #{loopIteration}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: isRunning && eventLoopPhase !== 'idle' ? [1, 1.2, 1] : 1 }}
              transition={{ duration: 1, repeat: Infinity }}
              className={`h-3 w-3 rounded-full ${phaseInfo.color}`}
            />
            <Badge variant="outline" className="text-sm">
              {phaseInfo.label}
            </Badge>
          </div>

          {isRunning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Activity className="h-4 w-4" />
              <span>Running...</span>
            </motion.div>
          )}

          <div className="pt-4 border-t w-full">
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span>1. Check Call Stack</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>2. Process Microtasks</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-purple-500" />
                <span>3. Process Tasks</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EventLoopIndicator;