import React from 'react';

interface VideoProps {
  src: string;
  controls?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, className }) => {
  return (
    <video src={src} controls={controls} className={`w-full h-auto ${className}`} aria-label="Video player">
      Your browser does not support the video tag.
    </video>
  );
};

export default Video;
