import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/media';

interface MediaPreviewProps {
  src?: string | null;
  alt: string;
  type?: 'image' | 'video';
  className?: string;
  controls?: boolean;
  muted?: boolean;
}

/**
 * Reusable image/video renderer that resolves backend `/uploads/*` URLs
 * and displays a clean fallback instead of a broken browser image icon.
 */
const MediaPreview: React.FC<MediaPreviewProps> = ({
  src,
  alt,
  type = 'image',
  className = 'w-full h-full object-cover',
  controls = false,
  muted = true,
}) => {
  const [failed, setFailed] = useState(false);
  const resolved = resolveMediaUrl(src);

  if (!resolved || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 via-gray-900 to-black text-gray-400 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-8 h-8 mb-1.5 opacity-70" />
        <span className="text-xs opacity-70 px-3 text-center truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  if (type === 'video') {
    return (
      <video
        src={resolved}
        className={className}
        controls={controls}
        muted={muted}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
};

export default MediaPreview;
