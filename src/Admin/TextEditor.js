import { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Attachment from "./Attachment";

function TextEditor() {
  const [content, setContent] = useState("");

  const modules = {
    toolbar: [
      //   [{ font: [] }, { size: [] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      //   [{ script: "sub" }, { script: "super" }],
      //   [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ align: [] }],
      //   ["blockquote", "code-block"],
      ["link", "image"],
      ["clean"],
    ],
  };

  return (
    <>
      <>
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          placeholder="Start typing..."
          className="text-editor"
        />
      </>
    </>
  );
}

export default TextEditor;
