'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  productName: string;
  aspectRatio?: 'square' | 'portrait' | 'standard';
  showThumbnails?: boolean;
  className?: string;
  onClickImage?: () => void;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  productName,
  aspectRatio = 'square',
  showThumbnails = false,
  className = '',
  onClickImage,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Filter valid image list or provide fallback
  const validImages = images && images.length > 0 ? images : ['/placeholder-product.svg'];
  const hasMultiple = validImages.length > 1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  // Touch handlers for mobile swipe
  const minSwipeDistance = 40;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && hasMultiple) {
      setCurrentIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
    }
    if (isRightSwipe && hasMultiple) {
      setCurrentIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
    }
  };

  const handleImageError = (index: number) => {
    setFailedImages((prev) => ({ ...prev, [index]: true }));
  };

  const aspectClass =
    aspectRatio === 'portrait'
      ? 'aspect-[3/4]'
      : aspectRatio === 'standard'
      ? 'aspect-[4/3]'
      : 'aspect-square';

  const currentImageSrc = failedImages[currentIndex]
    ? '/placeholder-product.svg'
    : validImages[currentIndex];

  return (
    <div className={`relative w-full select-none ${className}`}>
      {/* Main Image Container */}
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-2xl bg-brand-muted/70 group cursor-pointer`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={onClickImage}
        role="region"
        aria-label={`Image gallery for ${productName}`}
      >
        <Image
          src={currentImageSrc}
          alt={`${productName} - View ${currentIndex + 1} of ${validImages.length}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={currentIndex === 0}
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
          onError={() => handleImageError(currentIndex)}
        />

        {/* Desktop Prev/Next Hover Arrows */}
        {hasMultiple && (
          <>
            <button
              onClick={handlePrev}
              type="button"
              aria-label="Previous image"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-brand-dark shadow-soft-md backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 focus:opacity-100"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              onClick={handleNext}
              type="button"
              aria-label="Next image"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-brand-dark shadow-soft-md backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 focus:opacity-100"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </>
        )}

        {/* Dot / Pill Indicators */}
        {hasMultiple && (
          <div className="absolute bottom-2.5 left-0 right-0 flex items-center justify-center gap-1.5 z-10 px-3">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/40 backdrop-blur-md">
              {validImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => handleDotClick(e, idx)}
                  aria-label={`Jump to image ${idx + 1}`}
                  className={`transition-all duration-200 rounded-full ${
                    idx === currentIndex
                      ? 'w-4 h-1.5 bg-white'
                      : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Total images badge on mobile */}
        {hasMultiple && (
          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-sm text-white text-[11px] font-medium tracking-wide md:hidden">
            {currentIndex + 1}/{validImages.length}
          </div>
        )}
      </div>

      {/* Thumbnails row (optional for modal/detail view) */}
      {showThumbnails && hasMultiple && (
        <div className="flex items-center gap-2 mt-3 overflow-x-auto no-scrollbar py-1">
          {validImages.map((img, idx) => {
            const isFailed = failedImages[idx];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Select thumbnail ${idx + 1}`}
                className={`relative w-14 h-14 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                  idx === currentIndex
                    ? 'border-lavender-500 shadow-soft-sm scale-105'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <Image
                  src={isFailed ? '/placeholder-product.svg' : img}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  className="object-cover"
                  onError={() => handleImageError(idx)}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
