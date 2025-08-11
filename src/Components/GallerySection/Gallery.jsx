import "./Gallery.css";

// export default function Gallery({ images }) {
//   return (
//     <div className="gallery-main">
//       <h2>Burger Section</h2>
//       <div className="Gallery">
//         {images.map((imageUrl, i) => (
//           <img key={i} src={imageUrl} alt={`Image ${i + 1}`} />
//         ))}
//       </div>
//     </div>
//   );
// }

// import burger1 from "./assets/burger/burger1.png";
// import burger2 from "./assets/burger/burger2.png";
// import burger3 from "./assets/burger/burger3.png";
// import burger4 from "./assets/burger/burger4.png";

export default function Gallery() {
  return (
    <div>
      <h2>Burger Section</h2>
      <div className="gallery-main">
        <div className="Gallery">
          <img src="src\assets\burger\burger1.png" alt="" />
        </div>
        <div className="Gallery">
          <img src="src\assets\burger\burger2.png" alt="" />
        </div>
        <div className="Gallery">
          <img src="src\assets\burger\burger3.png" alt="" />
        </div>
        <div className="Gallery">
          <img src="src\assets\burger\burger4.png" alt="" />
        </div>
      </div>
    </div>
  );
}
