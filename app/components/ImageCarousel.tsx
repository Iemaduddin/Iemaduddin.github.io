"use client";
import React, { useId, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { LuChevronLeft as ChevronLeft, LuChevronRight as ChevronRight, LuImageOff as ImageOff, LuMaximize2 as Maximize2, LuImages as Images } from "react-icons/lu";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export interface CarouselImage {
  src: string;
  title?: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  onImageClick?: (index: number) => void;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showCaption?: boolean;
}

export default function ImageCarousel({ images, onImageClick, className = "", sizes = "(max-width: 1024px) 100vw, 50vw", priority = false, showCaption = true }: ImageCarouselProps) {
  const [failed, setFailed] = useState<string[]>([]);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const prevClass = `${uid}-prev`;
  const nextClass = `${uid}-next`;

  const valid = images.map((img, index) => ({ ...img, index })).filter((img) => !failed.includes(img.src));

  if (valid.length === 0) {
    return (
      <div className={`relative flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-muted)] px-4 text-center text-zinc-400 dark:text-zinc-500 ${className}`}>
        <ImageOff size={22} />
        <span className="text-[11px] leading-snug">
          Foto belum tersedia
          <span className="mt-0.5 block font-mono text-[10px] opacity-70">public{images[0]?.src}</span>
        </span>
      </div>
    );
  }

  return (
    <div className={`doc-swiper group relative min-w-0 w-full overflow-hidden rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-muted)] ${className}`}>
      <Swiper
        modules={[Pagination, Navigation]}
        pagination={{ clickable: true }}
        navigation={{ nextEl: `.${nextClass}`, prevEl: `.${prevClass}` }}
        spaceBetween={0}
        slidesPerView={1}
        className="h-full w-full"
      >
        {valid.map((img) => (
          <SwiperSlide key={img.src} className="h-full">
            <button type="button" onClick={() => onImageClick?.(img.index)} className="relative block h-full w-full cursor-pointer" aria-label={img.title}>
              <Image
                src={img.src}
                alt={img.title || "Dokumentasi"}
                fill
                sizes={sizes}
                priority={priority}
                onError={() => setFailed((prev) => [...prev, img.src])}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-ink-950/20" />
              {showCaption && img.title && (
                <span className="absolute inset-x-0 bottom-0 p-3 pr-16 sm:p-4 sm:pr-20 text-left">
                  <span className="line-clamp-2 block text-xs font-semibold leading-snug text-white">{img.title}</span>
                </span>
              )}
              <span className="absolute right-2.5 top-2.5 rounded-md bg-black/40 p-1.5 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Maximize2 size={13} />
              </span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {valid.length > 1 && (
        <>
          <button type="button" aria-label="Previous" className={`${prevClass} absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/65 group-hover:opacity-100`}>
            <ChevronLeft size={16} />
          </button>
          <button type="button" aria-label="Next" className={`${nextClass} absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/65 group-hover:opacity-100`}>
            <ChevronRight size={16} />
          </button>
          <span className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-mono text-white/90 backdrop-blur-sm">
            <Images size={11} />
            {valid.length}
          </span>
        </>
      )}
    </div>
  );
}
