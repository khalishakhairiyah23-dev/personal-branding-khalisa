import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import type { AnimationItem } from '../data/brandData';

interface AnimationLinkModalProps {
  isOpen: boolean;
  editingItem: AnimationItem | null;
  onSave: (item: AnimationItem) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

const PLATFORM_OPTIONS = [
  'YouTube',
  'Instagram',
  'TikTok',
  'Vimeo',
  'X / Twitter',
  'Platform Lain',
];

function detectPlatformFromUrl(url: string): string | null {
  const lower = url.toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return 'YouTube';
  }
  if (lower.includes('instagram.com')) {
    return 'Instagram';
  }
  if (lower.includes('tiktok.com')) {
    return 'TikTok';
  }
  if (lower.includes('vimeo.com')) {
    return 'Vimeo';
  }
  if (lower.includes('twitter.com') || lower.includes('x.com')) {
    return 'X / Twitter';
  }
  return null;
}

export function AnimationLinkModal({
  isOpen,
  editingItem,
  onSave,
  onDelete,
  onClose,
}: AnimationLinkModalProps) {
  const [title, setTitle] = useState('');
  const [watchUrl, setWatchUrl] = useState('');
  const [platform, setPlatform] = useState('YouTube');
  const [duration, setDuration] = useState('01:00');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [description, setDescription] = useState('');
  const [thumbnail, setThumbnail] = useState(
    './assets/aistudio/Screenshot_2026-11-17_091854_0a55824a.png'
  );
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingItem) {
      setTitle(editingItem.title);
      setWatchUrl(editingItem.watchUrl);
      setPlatform(editingItem.platform);
      setDuration(editingItem.duration);
      setYear(editingItem.year);
      setDescription(editingItem.description);
      setThumbnail(editingItem.thumbnail);
    } else {
      setTitle('');
      setWatchUrl('');
      setPlatform('YouTube');
      setDuration('00:45');
      setYear(String(new Date().getFullYear()));
      setDescription('');
      setThumbnail('./assets/aistudio/Screenshot_2026-11-17_091854_0a55824a.png');
    }
    setErrorMessage('');
  }, [isOpen, editingItem]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleUrlChange = (value: string) => {
    setWatchUrl(value);
    const detected = detectPlatformFromUrl(value);
    if (detected) {
      setPlatform(detected);
    }
  };

  const handleThumbnailUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Mohon pilih berkas gambar untuk cuplikan sampul animasi.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setThumbnail(reader.result);
        setErrorMessage('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !watchUrl.trim()) {
      setErrorMessage(
        'Mohon isi judul animasi dan tautan video (YouTube, Instagram, TikTok, dll.).'
      );
      return;
    }

    const normalizedUrl =
      watchUrl.trim().startsWith('http://') ||
      watchUrl.trim().startsWith('https://')
        ? watchUrl.trim()
        : `https://${watchUrl.trim()}`;

    onSave({
      id: editingItem?.id ?? `anim-${Date.now()}`,
      title: title.trim(),
      platform,
      duration: duration.trim() || '01:00',
      year: year.trim() || String(new Date().getFullYear()),
      thumbnail,
      thumbnailAlt: `Cuplikan animasi ${title.trim()}`,
      description:
        description.trim() ||
        'Karya animasi pendek yang dapat ditonton langsung melalui tautan platform di bawah.',
      watchUrl: normalizedUrl,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="anim-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-zinc-200">
          <div>
            <h2
              id="anim-modal-title"
              className="text-lg font-semibold text-zinc-950"
            >
              {editingItem
                ? 'Ubah Tautan & Detail Animasi'
                : 'Tambahkan Animasi Baru'}
            </h2>
            <p className="text-xs text-zinc-500">
              Tempel tautan animasi dari YouTube, TikTok, Instagram, atau platform lainnya
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal animasi"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label
              htmlFor="anim-url"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Tautan Video Animasi (URL)
            </label>
            <input
              id="anim-url"
              type="text"
              value={watchUrl}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder="https://youtube.com/watch?v=... atau https://www.instagram.com/reel/..."
              className="w-full px-3.5 py-2.5 text-sm font-mono text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="anim-title"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Judul Animasi
              </label>
              <input
                id="anim-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Animatic Karakter SPIQZIVA"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>

            <div>
              <label
                htmlFor="anim-platform"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Aplikasi / Platform Upload
              </label>
              <select
                id="anim-platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              >
                {PLATFORM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="anim-duration"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Durasi
              </label>
              <input
                id="anim-duration"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="01:18"
                className="w-full px-3.5 py-2.5 text-sm font-mono text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>

            <div>
              <label
                htmlFor="anim-year"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Tahun
              </label>
              <input
                id="anim-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="w-full px-3.5 py-2.5 text-sm font-mono text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-2">
              Cuplikan Sampul Animasi (Thumbnail)
            </span>
            <label className="flex items-center gap-4 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 hover:bg-zinc-100 transition-colors p-3.5 cursor-pointer">
              <img
                src={thumbnail}
                alt="Pratinjau sampul animasi"
                className="w-24 h-14 object-cover rounded-lg border border-zinc-200 shrink-0"
              />
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Ganti gambar sampul</span>
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Pilih tangkapan layar adegan animasi Anda (JPG/PNG)
                </p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleThumbnailUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div>
            <label
              htmlFor="anim-desc"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Deskripsi Singkat
            </label>
            <textarea
              id="anim-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ceritakan singkat konsep gerak, cerita, atau teknik animasi..."
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 resize-none"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-rose-700">
              {errorMessage}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {editingItem && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(editingItem.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-rose-700 border border-rose-200 rounded-lg hover:bg-rose-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-zinc-700 border border-zinc-200 rounded-lg hover:bg-zinc-50 cursor-pointer whitespace-nowrap"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-b from-[#A855F7] via-[#7E22CE] to-[#581C87] hover:from-[#B66CF9] hover:via-[#8B2CE0] hover:to-[#6B21A8] border border-purple-300/40 shadow-[inset_0_2px_6px_rgba(243,232,255,0.55),0_4px_14px_-2px_rgba(126,34,206,0.35)] rounded-lg transition-all cursor-pointer whitespace-nowrap"
              >
                Simpan Animasi
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
