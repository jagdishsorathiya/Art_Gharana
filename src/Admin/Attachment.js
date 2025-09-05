import { useState } from "react";

function Attachment() {
  const [file, setFile] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]); // Store selected file
  };

  return (
    <div className="attachment-file">
      <h2>Photo or Video</h2>
      <i className="fa-solid fa-cloud-arrow-up"></i>
      <br></br>
      <label className="btn" for="upload">
        <span>
          <i className="fa-solid fa-file-arrow-up"></i>
          Choose file
        </span>
        <input
          className="isVisuallyHidden"
          onChange={handleFileChange}
          id="upload"
          type="file"
          multiple
          required
        />
      </label>
      {file && <p className="mt-2 text-gray-600">Selected file: {file.name}</p>}
    </div>
  );
}

export default Attachment;
