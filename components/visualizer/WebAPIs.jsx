'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import useVisualizerStore from '@/lib/store';

const WebAPIs = () => {
  const webAPIs = useVisualizerStore((state) => state.webAPIs);

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-orange-500" />
          Web APIs
          <Badge variant="secondary" className="ml-auto">
            {webAPIs.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px]">
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {webAPIs.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center text-muted-foreground text-sm py-8"
                >
                  Empty
                </motion.div>
              ) : (
                webAPIs.map((api) => (
                  <motion.div
                    key={api.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800">
                      <CardContent className="p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-sm font-medium flex items-center gap-2">
                            <Clock className="h-3 w-3" />
                            {api.type}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {api.delay}ms
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Remaining</span>
                            <span>{Math.round(api.remaining)}ms</span>
                          </div>
                          <Progress 
                            value={((api.delay - api.remaining) / api.delay) * 100} 
                            className="h-1"
                          />
                        </div>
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

export default WebAPIs;