import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-4" aria-label="Image Gallery">
      {images.map((image, index) => (
        <img key={index} src={image} alt={`gallery-item-${index}`} className="w-full h-auto" />
      ))}
    </div>
  );
};

export default Gallery;
