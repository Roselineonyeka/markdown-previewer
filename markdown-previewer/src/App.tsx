import { useState, useEffect } from "react";
import { marked } from "marked";
import "./App.css";

const defaultMarkdown = `# Welcome to My Markdown Previewer

## This is a sub-heading

[Visit Google](https://google.com)

Here is some \`inline code\`

\`\`\`
function helloWorld() {
  console.log("Hello world");
}
\`\`\`

- Learn React
- Build Projects
- Get Better

> This is a blockquote

![React Logo](https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg)

**This text is bold**
`;
function App() {
  // const [text, setText] = useState(defaultMarkdown);

  const savedText = localStorage.getItem("markdown");
  const [text, setText] = useState(savedText || defaultMarkdown);

  useEffect(() => {
    localStorage.setItem("markdown", text);
  }, [text]);
  // const handleSave = () => {
  //   localStorage.setItem("markdown", text);
  // };
  // const handleClear = () => {
  //   setText("");
  //   localStorage.removeItem("markdown");
  // };

  return (
    <div className="app-container">
      <h1 className="title">Markdown Previewer</h1>
      {/* <div className="buttons">
        <button onClick={handleSave}>Save</button>
        <button onClick={handleClear}>Clear</button>
      </div> */}

      <div className="editor-preview-container">
        {/* EDITOR */}
        <div className="editor-box">
          <div className="toolbar">
            <div className="left">
              <span className="logo">(🔥)</span>
              <span className="subtitle">Editor</span>
            </div>
          </div>

          <textarea
            id="editor"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        {/* PREVIEW */}
        <div className="preview-box">
          <div className="toolbar">
            <div className="left">
              <span className="logo">(🔥)</span>
              <span className="subtitle">Preview</span>
            </div>
          </div>

          <div
            id="preview"
            dangerouslySetInnerHTML={{
              __html: marked.parse(text),
            }}
          />
        </div>
      </div>
    </div>
  );
}
export default App;
