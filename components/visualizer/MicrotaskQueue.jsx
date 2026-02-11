'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';
import useVisualizerStore from '@/lib/store';

const MicrotaskQueue = () => {
  const microtaskQueue = useVisualizerStore((state) => state.microtaskQueue);

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          Microtask Queue
          <Badge variant="secondary" className="ml-auto">
            {microtaskQueue.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px]">
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {microtaskQueue.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-muted-foreground text-sm py-8"
                >
                  Empty
                </motion.div>
              ) : (
                microtaskQueue.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-2">
                          {index === 0 && (
                            <Zap className="h-4 w-4 text-green-600 dark:text-green-400" />
                          )}
                          <span className="font-mono text-sm font-medium flex-1">
                            {task.name}
                          </span>
                          <Badge className="text-xs bg-green-600">
                            High Priority
                          </Badge>
                        </div>
                        {index === 0 && (
                          <div className="mt-1 text-xs text-muted-foreground">
                            Next to execute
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

export default MicrotaskQueue;