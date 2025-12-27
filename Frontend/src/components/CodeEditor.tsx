import React, { Suspense, lazy, useRef, useState, useEffect } from "react";

// Requires installation: `npm install @monaco-editor/react monaco-editor`
const MonacoEditor = lazy(() => import("@monaco-editor/react")) as any;

interface Props {
  value: string;
  language?: string;
  onChange: (v: string) => void;
}

const CodeEditor: React.FC<Props> = ({ value, language = "javascript", onChange }) => {
  const [recording, setRecording] = useState(false);
  const [macro, setMacro] = useState<string[]>([]);
  const [playing, setPlaying] = useState(false);
  const editorValueRef = useRef(value);

  useEffect(() => {
    editorValueRef.current = value;
  }, [value]);

  // record snapshots of the editor value
  const handleChange = (v: string) => {
    onChange(v);
    if (recording) {
      setMacro((m) => [...m, v]);
    }
  };

  const startRecording = () => {
    setMacro([editorValueRef.current]);
    setRecording(true);
  };

  const stopRecording = () => setRecording(false);

  const playMacro = async (speed = 300) => {
    if (macro.length === 0) return;
    setPlaying(true);
    for (let i = 0; i < macro.length; i++) {
      onChange(macro[i]);
      // small delay
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, speed));
    }
    setPlaying(false);
  };

  const clearMacro = () => setMacro([]);

  return (
    <div className="w-full border border-gray-800 rounded">
      <div className="p-2 flex gap-2 items-center bg-gray-900 border-b border-gray-800">
        <button onClick={startRecording} disabled={recording} className="px-3 py-1 bg-yellow-600 rounded text-sm">Record</button>
        <button onClick={stopRecording} disabled={!recording} className="px-3 py-1 bg-gray-700 rounded text-sm">Stop</button>
        <button onClick={() => playMacro(200)} disabled={playing || macro.length === 0} className="px-3 py-1 bg-green-600 rounded text-sm">Play</button>
        <button onClick={clearMacro} className="px-3 py-1 bg-red-600 rounded text-sm">Clear</button>
        <div className="text-xs text-gray-400 ml-auto">Macro steps: {macro.length}</div>
      </div>
      <div className="h-80">
        <Suspense fallback={<div className="p-4 text-gray-400">Loading editor...</div>}>
          <MonacoEditor
            height="100%"
            defaultLanguage={language}
            defaultValue={value}
            value={value}
            onChange={(v: any) => handleChange(v ?? "")}
            theme="vs-dark"
            options={{ minimap: { enabled: false } }}
          />
        </Suspense>
      </div>
    </div>
  );
};

export default CodeEditor;
