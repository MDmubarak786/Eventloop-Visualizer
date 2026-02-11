'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Copy, Trash2 } from 'lucide-react';
import useVisualizerStore from '@/lib/store';
import { toast } from 'sonner';

const ConsoleOutput = () => {
  const consoleOutput = useVisualizerStore((state) => state.consoleOutput);
  const clearConsole = useVisualizerStore((state) => state.clearConsole);

  const copyToClipboard = () => {
    const text = consoleOutput.map(entry => entry.message).join('\n');
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const getLogColor = (type) => {
    switch (type) {
      case 'error':
        return 'text-red-600 dark:text-red-400';
      case 'warn':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'log':
      default:
        return 'text-foreground';
    }
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Terminal className="h-4 w-4" />
            Console
            <Badge variant="secondary">
              {consoleOutput.length}
            </Badge>
          </CardTitle>
          <div className="flex gap-2">
            {consoleOutput.length > 0 && (
              <>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={copyToClipboard}
                  className="h-8"
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={clearConsole}
                  className="h-8"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px]">
          <div className="space-y-1 font-mono text-sm bg-muted/30 p-3 rounded-md min-h-[200px]">
            <AnimatePresence mode="popLayout">
              {consoleOutput.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-muted-foreground text-center py-8"
                >
                  No output yet
                </motion.div>
              ) : (
                consoleOutput.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`py-1 ${getLogColor(entry.type)}`}
                  >
                    <span className="text-muted-foreground mr-2">›</span>
                    {entry.message}
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ConsoleOutput;