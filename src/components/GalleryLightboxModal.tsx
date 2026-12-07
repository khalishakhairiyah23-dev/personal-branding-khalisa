import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AccentPreset,
  AssignmentGalleryItem,
} from '../data/brandData';
import { ResilientImage } from './ResilientImage';

export interface LightboxWorkItem {
  id: string;
  title: string;
  medium: string;
  year: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  galleryItems?: AssignmentGalleryItem[];
  description: string;
  subject?: string;
  semester?: string;
  category?: string;
  isCustom?: boolean;
}

interface GalleryLightboxModalProps {
  work: LightboxWorkItem | null;
  currentIndex: number;
  totalCount: number;
  accent: AccentPreset;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDeleteCustom?: (id: string) => void;
}

export function GalleryLightboxModal({
  work,
  currentIndex,
  totalCount,
  accent,
  onClose,
  onPrev,
  onNext,
  onDeleteCustom,
}: GalleryLightboxModalProps) {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && totalCount > 1) {
        onPrev();
      } else if (event.key === 'ArrowRight' && totalCount > 1) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [work, totalCount, onClose, onPrev, onNext]);

  if (!work) return null;

  const primaryBadge = work.subject ?? work.category ?? 'Karya';
  const contextMeta = work.semester ?? work.year;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-work-title"
      className="fixed inset-0 z-50 flex flex-col bg-zinc-950/95 text-zinc-100 backdrop-blur-xs"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 px-6 md:px-10 py-4 border-b border-zinc-800/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 text-xs text-zinc-400 min-w-0">
          <span className="font-mono tabular-nums text-zinc-300 whitespace-nowrap">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(totalCount).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-zinc-200 font-medium whitespace-nowrap">
            {primaryBadge}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline truncate">{work.medium}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums whitespace-nowrap">
            {contextMeta}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {work.isCustom && onDeleteCustom && (
            <button
              type="button"
              onClick={() => onDeleteCustom(work.id)}
              aria-label="Hapus item ini"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-300 border border-zinc-800 rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Hapus</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tampilan pratinjau"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 text-zinc-200 hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Unobstructed Media Stage */}
      <div
        className="flex-1 min-h-0 flex items-center justify-center px-4 md:px-14 py-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {totalCount > 1 && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Karya sebelumnya"
            className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:bg-zinc-800 transition-colors cursor-pointer mr-6 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}

        <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
          {work.galleryItems && work.galleryItems.length > 0 ? (
            <div
              className={`grid gap-4 w-full max-h-[65vh] items-start ${
                work.galleryItems.length >= 3
                  ? 'grid-cols-1 sm:grid-cols-3'
                  : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {work.galleryItems.map((item, idx) => (
                <div
                  key={`${item.image}-${idx}`}
                  className="flex flex-col items-center gap-2"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.label || work.title}
                    className="max-h-[54vh] w-full object-contain rounded-xl border border-zinc-800 bg-zinc-900"
                  />
                  {item.label && (
                    <p className="text-xs font-medium text-zinc-200 text-center">
                      {item.label}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : work.secondaryImage ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-h-[65vh] items-center">
              <ResilientImage
                src={work.image}
                alt={work.imageAlt}
                fallbackTitle={work.title}
                className="max-h-[60vh] w-full object-contain rounded-xl border border-zinc-800 bg-zinc-900"
              />
              <ResilientImage
                src={work.secondaryImage}
                alt={work.secondaryImageAlt || work.imageAlt}
                fallbackTitle={work.title}
                className="max-h-[60vh] w-full object-contain rounded-xl border border-zinc-800 bg-zinc-900"
              />
            </div>
          ) : (
            <ResilientImage
              src={work.image}
              alt={work.imageAlt}
              fallbackTitle={work.title}
              className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl border border-zinc-800 bg-zinc-900"
            />
          )}
        </div>

        {totalCount > 1 && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Karya berikutnya"
            className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:bg-zinc-800 transition-colors cursor-pointer ml-6 shrink-0"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Bottom Description */}
      <div
        className="border-t border-zinc-800/80 bg-zinc-950 px-6 md:px-10 py-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <h2
              id="lightbox-work-title"
              className="font-display text-lg md:text-xl font-semibold text-white"
            >
              {work.title}
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {work.description}
            </p>
            <p className="text-xs text-zinc-500">
              {work.subject
                ? `Mata Pelajaran ${work.subject} · ${work.semester ?? ''} (${work.year})`
                : `${primaryBadge} · ${work.medium} (${work.year})`}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {totalCount > 1 && (
              <div className="flex md:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Karya sebelumnya"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 text-zinc-200 hover:bg-zinc-800 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Karya berikutnya"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 text-zinc-200 hover:bg-zinc-800 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              style={{ backgroundColor: accent.hex }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
            >
              <span>Tutup Pratinjau</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
