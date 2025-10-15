'use client';
import ReactPlayer from 'react-player/lazy';

interface VideoPlayerProps {
  url: string;
}

export default function VideoPlayer({ url }: VideoPlayerProps) {
  return (
    <div className="relative aspect-video">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        controls
        playing
        light // Show thumbnail and play button
      />
    </div>
  );
}