import Editor from "@monaco-editor/react";

export default function CodeEditor({ code, setCode, language }) {
  return (
    <Editor
      height="90vh"
      language={language}
      value={code}
      theme="vs-dark"
      onChange={(value) => setCode(value)}
    />
  );
}