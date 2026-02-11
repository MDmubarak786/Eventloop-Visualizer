'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import useVisualizerStore from '@/lib/store';

const CallbackQueue = () => {
  const callbackQueue = useVisualizerStore((state) => state.callbackQueue);

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-purple-500" />
          Callback Queue (Tasks)
          <Badge variant="secondary" className="ml-auto">
            {callbackQueue.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px]">
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {callbackQueue.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-muted-foreground text-sm py-8"
                >
                  Empty
                </motion.div>
              ) : (
                callbackQueue.map((callback, index) => (
                  <motion.div
                    key={callback.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-2">
                          {index === 0 && (
                            <ArrowRight className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                          )}
                          <span className="font-mono text-sm font-medium flex-1">
                            {callback.name}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {callback.type}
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

export default CallbackQueue;