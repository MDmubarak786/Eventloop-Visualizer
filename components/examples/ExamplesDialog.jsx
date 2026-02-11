'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { codeExamples } from '@/lib/examples';
import { Code2, Clock, Zap } from 'lucide-react';

const ExamplesDialog = ({ open, onOpenChange, onSelectExample }) => {
  const [selectedCategory, setSelectedCategory] = useState('Basic');

  const categories = ['Basic', 'Intermediate', 'Advanced'];
  const filteredExamples = codeExamples.filter(
    (example) => example.category === selectedCategory
  );

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Basic':
        return <Code2 className="h-4 w-4" />;
      case 'Intermediate':
        return <Clock className="h-4 w-4" />;
      case 'Advanced':
        return <Zap className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Code Examples</DialogTitle>
          <DialogDescription>
            Choose from pre-built examples to understand how the event loop works
          </DialogDescription>
        </DialogHeader>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="gap-2">
                {getCategoryIcon(category)}
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-4">
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-4">
                  {filteredExamples.map((example) => (
                    <Card key={example.id} className="hover:border-primary transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{example.title}</CardTitle>
                            <CardDescription className="mt-1">
                              {example.description}
                            </CardDescription>
                          </div>
                          <Badge variant="outline">{example.category}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto mb-3">
                          <code>{example.code}</code>
                        </pre>
                        <Button
                          onClick={() => {
                            onSelectExample(example.code);
                            onOpenChange(false);
                          }}
                          className="w-full"
                        >
                          Load Example
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default ExamplesDialog;