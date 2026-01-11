import { useState, useRef, useEffect } from "react";
import { Play } from "lucide-react";

interface ImageGalleryProps {
  images: string[];
  productName: string;
  video?: string;
  showPromoBadge?: boolean;
  /** When true and video is provided, the gallery opens on the video. */
  defaultShowVideo?: boolean;
  /** Where the video should appear in the thumbnails. */
  videoPlacement?: "first" | "last";
  /** When provided, forces the first image to be shown (overrides video) */
  forceShowFirstImage?: boolean;
}

export function ImageGallery({
  images,
  productName,
  video,
  defaultShowVideo = false,
  videoPlacement = "last",
  forceShowFirstImage = false,
}: ImageGalleryProps) {
  const hasVideo = Boolean(video);
  const videoIndex = hasVideo ? (videoPlacement === "first" ? 0 : images.length) : 0;

  // Se forceShowFirstImage estiver ativo, não abrimos no vídeo
  const shouldOpenOnVideo = !forceShowFirstImage && hasVideo && (defaultShowVideo || videoPlacement === "first");

  // Para forceShowFirstImage, precisamos calcular o índice correto da primeira imagem
  const firstImageIndex = hasVideo && videoPlacement === "first" ? 1 : 0;

  const [currentIndex, setCurrentIndex] = useState(() => 
    forceShowFirstImage ? firstImageIndex : (shouldOpenOnVideo ? videoIndex : 0)
  );
  const [showVideo, setShowVideo] = useState(() => shouldOpenOnVideo);
  const videoRef = useRef<HTMLVideoElement>(null);

  const allMedia = hasVideo
    ? videoPlacement === "first"
      ? (["video", ...images] as const)
      : ([...images, "video"] as const)
    : (images as unknown as readonly string[]);

  const currentMedia = allMedia[currentIndex];
  const isVideo = currentMedia === "video";

  // Reset when images array changes (model change) or forceShowFirstImage changes
  useEffect(() => {
    if (forceShowFirstImage) {
      // Quando forceShowFirstImage está ativo, mostra a primeira imagem (não o vídeo)
      const imgIndex = hasVideo && videoPlacement === "first" ? 1 : 0;
      setCurrentIndex(imgIndex);
      setShowVideo(false);
      return;
    }

    const openOnVideo = Boolean(video) && (defaultShowVideo || videoPlacement === "first");

    if (openOnVideo) {
      setCurrentIndex(videoPlacement === "first" ? 0 : images.length);
      setShowVideo(true);
      return;
    }

    setCurrentIndex(0);
    setShowVideo(false);
  }, [images, video, defaultShowVideo, videoPlacement, forceShowFirstImage, hasVideo]);

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
    if (allMedia[index] === "video") {
      setShowVideo(true);
    } else {
      setShowVideo(false);
    }
  };

  return (
    <div className="flex gap-3">
      {/* Thumbnails - Lado esquerdo (vertical) */}
      <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {allMedia.map((media, index) => (
          <button
            key={`${media}-${index}`}
            onClick={() => handleThumbnailClick(index)}
            className={`relative w-16 h-16 flex-shrink-0 rounded-lg border-2 overflow-hidden transition-all duration-200 bg-white ${
              index === currentIndex 
                ? "border-primary ring-2 ring-primary/30 scale-105" 
                : "border-border hover:border-primary/50"
            }`}
          >
            {media === "video" && video ? (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <Play size={18} className="text-muted-foreground" />
              </div>
            ) : (
              <img
                src={media as string}
                alt={`Miniatura ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Image/Video - Lado direito */}
      <div className="flex-1 relative aspect-square bg-white rounded-lg overflow-hidden border border-border shadow-sm">
        {isVideo && video ? (
          <video
            ref={videoRef}
            src={video}
            className="w-full h-full object-contain"
            controls
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            src={currentMedia as string}
            alt={`${productName} - Imagem ${currentIndex + 1}`}
            className="w-full h-full object-contain transition-opacity duration-200"
            loading={currentIndex === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={currentIndex === 0 ? "high" : "auto"}
          />
        )}
      </div>
    </div>
  );
}
