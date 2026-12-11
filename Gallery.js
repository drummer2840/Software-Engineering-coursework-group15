import "./Gallery.css"; // this should bring in the gallery styling

// this is the list of pictures, change the file names and captions to match yours
const pictures = [
  { file: "showposter.jpg"},
  { file: "upsidedown.jpg"},
  { file: "cuffs.jpg"},
  { file: "portrait.jpg"},
  { file: "chained.jpg"},
  { file: "trapped.jpg"},
  { file: "tied.jpg"},
  { file: "water.jpg"},
  { file: "harry and bess poster.jpg"},
  { file: "houdinielephant.jpg"},
];

function Gallery() {
  return (
    <div className="gallery">
      <h2>Houdini Photo Gallery</h2>

      {/* this holds all of the pictures in a grid */}
      <div className="picture-grid">
        {pictures.map((picture, index) => (
          <div key={index} className="picture-card">
            <img src={"/gallery/" + picture.file} alt={picture.caption} />
            <p>{picture.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;