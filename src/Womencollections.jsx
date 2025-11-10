import React from "react";

const WomenCollection = ({ collection }) => {
  const { title, image1, image2, image3, image4, image5, image6 } = collection;

  return (
    <div className="collectionSection">
      <h2>{title}</h2>
      <div className="bannerBox">
        <img src="\womenbanner.jpg" alt="Women Banner" />
      </div>
      <div className="collectionImages">
        {[image1, image2, image3, image4, image5, image6].map((img, i) => (
          <img key={i} src={img} alt={`${title} ${i + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default WomenCollection;
