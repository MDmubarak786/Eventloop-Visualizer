'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Toaster } from 'sonner';
import CallStack from '@/components/visualizer/CallStack';
import WebAPIs from '@/components/visualizer/WebAPIs';
import CallbackQueue from '@/components/visualizer/CallbackQueue';
import MicrotaskQueue from '@/components/visualizer/MicrotaskQueue';
import ConsoleOutput from '@/components/visualizer/ConsoleOutput';
import EventLoopIndicator from '@/components/visualizer/EventLoopIndicator';
import ExecutionControls from '@/components/controls/ExecutionControls';
import ExamplesDialog from '@/components/examples/ExamplesDialog';
import useVisualizerStore from '@/lib/store';
import ExecutionEngine from '@/lib/interpreter/executor';
import { toast } from 'sonner';

// Dynamic import for Monaco Editor to avoid SSR issues
const CodeEditor = dynamic(() => import('@/components/visualizer/CodeEditor'), {
  ssr: false,
  loading: () => <div className="h-full flex items-center justify-center bg-muted">Loading editor...</div>
});

const App = () => {
  const [examplesOpen, setExamplesOpen] = useState(false);
  const [executor] = useState(() => new ExecutionEngine());
  
  const code = useVisualizerStore((state) => state.code);
  const setCode = useVisualizerStore((state) => state.setCode);
  const reset = useVisualizerStore((state) => state.reset);
  const setIsRunning = useVisualizerStore((state) => state.setIsRunning);

  const handleRun = async () => {
    try {
      reset();
      setIsRunning(true);
      await executor.execute(code, useVisualizerStore.getState());
      toast.success('Execution started!');
    } catch (error) {
      toast.error(error.message);
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    executor.stopEventLoop();
    reset();
    toast.info('Reset complete');
  };

  const handleSelectExample = (exampleCode) => {
    handleReset();
    setCode(exampleCode);
    toast.success('Example loaded!');
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-background px-4 md:px-6 py-3 md:py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">EventLoop.dev</h1>
            <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">
              Interactive JavaScript Event Loop Visualizer
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right text-xs md:text-sm hidden md:block">
              <p className="font-medium">Learn JavaScript Async</p>
              <p className="text-muted-foreground text-xs">See the magic happen in real-time</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-7xl mx-auto p-3 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 h-full">
            {/* Left Panel - Code Editor */}
            <div className="flex flex-col h-full min-h-[300px] lg:min-h-0">
              <div className="mb-2">
                <h2 className="text-base md:text-lg font-semibold">Code Editor</h2>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Write or load JavaScript code to visualize
                </p>
              </div>
              <div className="flex-1 min-h-[250px] lg:min-h-0">
                <CodeEditor value={code} onChange={setCode} />
              </div>
            </div>

            {/* Right Panel - Visualizations */}
            <div className="flex flex-col h-full min-h-[600px] lg:min-h-0">
              <div className="mb-2">
                <h2 className="text-base md:text-lg font-semibold">Execution Visualization</h2>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Watch how JavaScript processes your code
                </p>
              </div>
              <div className="flex-1 min-h-0 overflow-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {/* Call Stack */}
                  <div className="min-h-[200px] md:min-h-[280px]">
                    <CallStack />
                  </div>

                  {/* Web APIs */}
                  <div className="min-h-[200px] md:min-h-[280px]">
                    <WebAPIs />
                  </div>

                  {/* Callback Queue */}
                  <div className="min-h-[200px] md:min-h-[280px]">
                    <CallbackQueue />
                  </div>

                  {/* Microtask Queue */}
                  <div className="min-h-[200px] md:min-h-[280px]">
                    <MicrotaskQueue />
                  </div>

                  {/* Event Loop Indicator */}
                  <div className="min-h-[200px] md:min-h-[280px]">
                    <EventLoopIndicator />
                  </div>

                  {/* Console Output */}
                  <div className="min-h-[200px] md:min-h-[280px]">
                    <ConsoleOutput />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Execution Controls */}
      <ExecutionControls
        onRun={handleRun}
        onReset={handleReset}
        onOpenExamples={() => setExamplesOpen(true)}
      />

      {/* Examples Dialog */}
      <ExamplesDialog
        open={examplesOpen}
        onOpenChange={setExamplesOpen}
        onSelectExample={handleSelectExample}
      />

      {/* Toast Notifications */}
      <Toaster position="top-right" />
    </div>
  );
};

export default App;
