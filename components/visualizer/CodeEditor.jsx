'use client';

import Editor from '@monaco-editor/react';
import { Card } from '@/components/ui/card';

const CodeEditor = ({ value, onChange }) => {
  return (
    <Card className="h-full overflow-hidden">
      <Editor
        height="100%"
        defaultLanguage="javascript"
        value={value}
        onChange={onChange}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on'
        }}
      />
    </Card>
  );
};

export default CodeEditor;