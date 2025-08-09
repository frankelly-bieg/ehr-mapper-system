import AceEditor from 'react-ace';

import 'ace-builds/src-noconflict/mode-json';
import 'ace-builds/src-noconflict/theme-github';

interface JsonEditorProps {
  value?: string;
  onChange: (value: string) => void;
}

export default function JsonEditor({ value, onChange }: JsonEditorProps) {
  return (
    <AceEditor
      mode="json"
      theme="github"
      name="mapping-editor"
      width="100%"
      height="100%"
      value={value}
      onChange={onChange}
      editorProps={{ $blockScrolling: true }}
      setOptions={{
        tabSize: 2,
        useSoftTabs: true,
      }}
    />
  );
}
