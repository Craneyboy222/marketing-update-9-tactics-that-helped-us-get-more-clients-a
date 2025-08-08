import React from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className }) => {
  const mapSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`;
  return (
    <iframe
      src={mapSrc}
      className={`w-full h-64 ${className}`}
      loading="lazy"
      title="Location Map"
      aria-label="Embedded map"
    ></iframe>
  );
};

export default Map;
