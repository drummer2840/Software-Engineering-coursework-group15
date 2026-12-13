import { useState } from "react";
import stamp from "../webpageimage/houdinistamp.jpg";
import "./Gallery.css";

const pictures = [
  { file: "showposter.jpg", caption: "Houdini show poster" },
  { file: "upsidedown.jpg", caption: "Houdini upside down" },
  { file: "cuffs.jpg", caption: "Houdini in handcuffs" },
  { file: "portrait.jpg", caption: "Portrait of Houdini" },
  { file: "chained.jpg", caption: "Houdini in chains" },
  { file: "trapped.jpg", caption: "Houdini preparing an escape" },
  { file: "tied.jpg", caption: "Houdini tied up" },
  { file: "water.jpg", caption: "Houdini's water escape" },
  { file: "harry and bess poster.jpg", caption: "Harry and Bess Houdini poster" },
  { file: "houdinielephant.jpg", caption: "Houdini's vanishing elephant illusion" },
];

function Gallery() {
  const [missingFiles, setMissingFiles] = useState([]);

  return (
    <div className="gallery">
      <h2>Houdini Photo Gallery</h2>
      <div className="picture-grid">
        <figure className="picture-card">
          <img src={stamp} alt="Harry Houdini on a postage stamp" />
          <figcaption>Harry Houdini postage stamp</figcaption>
        </figure>
        {pictures.map(({ file, caption }) => (
          <figure key={file} className="picture-card" hidden={missingFiles.includes(file)}>
            {!missingFiles.includes(file) && (
              <img
                src={process.env.PUBLIC_URL + "/gallery/" + file}
                alt={caption}
                onError={() => setMissingFiles(files => [...files, file])}
              />
            )}
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
