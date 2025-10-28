import React, { useState, useEffect } from "react";
import { SandpackProvider, SandpackLayout, SandpackCodeEditor, SandpackPreview } from "@codesandbox/sandpack-react";
import { v4 as uuidv4 } from "uuid";

const defaultFiles = {
  "/src/index.js": {
    code: `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
createRoot(document.getElementById("root")).render(<App />);`,
    active: true
  },
  "/src/App.js": {
    code: `import React from "react";
export default function App(){ return <div style={{padding:20}}>Hello from CipherStudio preview!</div> }`,
  },
  "/package.json": {
    code: JSON.stringify({
      dependencies: { react: "18.2.0", "react-dom": "18.2.0" }
    }, null, 2)
  }
};

export default function App() {
  const [projectId, setProjectId] = useState(() => localStorage.getItem("cipherstudio.projectId") || uuidv4());
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem("cipherstudio.files");
    return saved ? JSON.parse(saved) : defaultFiles;
  });

  useEffect(() => {
    localStorage.setItem("cipherstudio.files", JSON.stringify(files));
  }, [files]);

  const createFile = () => {
    const name = `/src/File${Object.keys(files).length + 1}.js`;
    setFiles(prev => ({ ...prev, [name]: { code: `export default function Component(){ return <div>New file ${name}</div> }` } }));
  };

  const saveProject = () => {
    const payload = { projectId, files };
    // save to localStorage - backend optional
    localStorage.setItem(`cipherstudio.project.${projectId}`, JSON.stringify(payload));
    alert("Project saved locally with id: " + projectId);
  };

  const loadProject = () => {
    const data = localStorage.getItem(`cipherstudio.project.${projectId}`);
    if (!data) { alert("No project found for id: " + projectId); return; }
    const parsed = JSON.parse(data);
    setFiles(parsed.files || defaultFiles);
    alert("Project loaded.");
  };

  return (
    <div className="app">
      <div className="left">
        <div className="toolbar">
          <button className="btn" onClick={createFile}>New File</button>
          <button className="btn" onClick={() => { const id = prompt("Enter projectId", projectId); if (id) setProjectId(id); }}>Set ID</button>
          <button className="btn" onClick={saveProject}>Save</button>
          <button className="btn" onClick={loadProject}>Load</button>
        </div>
        <div className="files">
          {Object.keys(files).map((f) => (
            <div key={f} className="file-item" onClick={() => {
              const newCode = prompt("Edit code for " + f, files[f].code);
              if (newCode !== null) setFiles(prev => ({ ...prev, [f]: { code: newCode } }));
            }}>{f}</div>
          ))}
        </div>
        <div style={{marginTop:8}}>
          <small>Project ID: {projectId}</small>
        </div>
      </div>

      <div className="main">
        <div className="topbar"><strong>CipherStudio — React in browser</strong><span>Live preview powered by Sandpack</span></div>
        <div className="editor" style={{display:"flex", gap:12}}>
          <SandpackProvider files={files} template="react">
            <SandpackLayout style={{flex:1, display:"flex", minHeight:0}}>
              <div style={{flex:1}}>
                <SandpackCodeEditor showLineNumbers editorWidth={600} />
              </div>
              <div style={{width: "50%", minWidth:300, background:"#fff"}}>
                <SandpackPreview />
              </div>
            </SandpackLayout>
          </SandpackProvider>
        </div>
      </div>
    </div>
  );
}