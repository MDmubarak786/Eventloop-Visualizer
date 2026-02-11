'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import useVisualizerStore from '@/lib/store';

const CallStack = () => {
  const callStack = useVisualizerStore((state) => state.callStack);

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-blue-500" />
          Call Stack
          <Badge variant="secondary" className="ml-auto">
            {callStack.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px]">
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {callStack.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-muted-foreground text-sm py-8"
                >
                  Empty
                </motion.div>
              ) : (
                [...callStack].reverse().map((frame, index) => (
                  <motion.div
                    key={frame.id}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-sm font-medium">
                            {frame.name}
                          </span>
                          <Badge 
                            variant={frame.type === 'sync' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {frame.type}
                          </Badge>
                        </div>
                        {index === 0 && (
                          <div className="mt-1 text-xs text-muted-foreground">
                            ← Currently executing
                          </div>
                        )}
                      </CardContent>
                    </Card>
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

export default CallStack;