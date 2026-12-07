import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Upload, X } from 'lucide-react';
import type {
  AccentPreset,
  ArtworkCategory,
  GalleryArtwork,
} from '../data/brandData';

interface AddArtworkModalProps {
  isOpen: boolean;
  accent: AccentPreset;
  onAdd: (artwork: GalleryArtwork) => void;
  onClose: () => void;
}

const ARTWORK_CATEGORIES: Exclude<ArtworkCategory, 'Semua'>[] = [
  'Ilustrasi Karakter',
  'Desain Karakter',
  'Poster & Editorial',
];

export function AddArtworkModal({
  isOpen,
  accent,
  onAdd,
  onClose,
}: AddArtworkModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] =
    useState<Exclude<ArtworkCategory, 'Semua'>>('Ilustrasi Karakter');
  const [medium, setMedium] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [description, setDescription] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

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

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Mohon pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
        setErrorMessage('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !imageDataUrl.trim()) {
      setErrorMessage('Mohon unggah gambar karya dan isi judul karya terlebih dahulu.');
      return;
    }

    const glowRgb =
      category === 'Poster & Editorial' ? '37, 99, 235' : '126, 34, 206';

    onAdd({
      id: `karya-${Date.now()}`,
      title: title.trim(),
      category,
      medium: medium.trim() || 'Ilustrasi Digital',
      year: year.trim() || String(new Date().getFullYear()),
      image: imageDataUrl,
      imageAlt: `${title.trim()} (${category})`,
      description:
        description.trim() ||
        'Karya ilustrasi dan eksplorasi visual dalam koleksi Galeri Karya.',
      glowRgb,
      aspectClass: 'aspect-[4/3]',
      isCustom: true,
    });

    setTitle('');
    setMedium('');
    setDescription('');
    setImageDataUrl('');
    setErrorMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-artwork-title"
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
              id="add-artwork-title"
              className="text-lg font-semibold text-zinc-950"
            >
              Tambah Karya ke Galeri
            </h2>
            <p className="text-xs text-zinc-500">
              Unggah ilustrasi, desain karakter, atau poster untuk ditampilkan di Galeri Karya
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir tambah karya"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-2">
              Gambar Karya
            </span>
            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 hover:bg-zinc-100 transition-colors p-5 cursor-pointer text-center">
              {imageDataUrl ? (
                <img
                  src={imageDataUrl}
                  alt="Pratinjau gambar karya"
                  className="max-h-44 rounded-lg object-contain"
                />
              ) : (
                <>
                  <Upload className="w-5 h-5 text-zinc-500" />
                  <span className="text-sm font-medium text-zinc-800">
                    Pilih berkas gambar dari perangkat
                  </span>
                  <span className="text-xs text-zinc-500">
                    Format JPG, PNG, atau WebP
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="artwork-category"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Kategori Karya
              </label>
              <select
                id="artwork-category"
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value as Exclude<ArtworkCategory, 'Semua'>
                  )
                }
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              >
                {ARTWORK_CATEGORIES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="artwork-title"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Judul Karya
              </label>
              <input
                id="artwork-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Ilustrasi Karakter Senja"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="artwork-medium"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Medium / Aplikasi
              </label>
              <input
                id="artwork-medium"
                type="text"
                value={medium}
                onChange={(e) => setMedium(e.target.value)}
                placeholder="ibisPaint X · Digital Painting"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>

            <div>
              <label
                htmlFor="artwork-year"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Tahun
              </label>
              <input
                id="artwork-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 font-mono border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="artwork-desc"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Deskripsi Karya
            </label>
            <textarea
              id="artwork-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ceritakan konsep, suasana, atau proses pembuatan karya ini..."
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 resize-none"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-rose-700">
              {errorMessage}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-zinc-700 border border-zinc-200 rounded-lg hover:bg-zinc-50 cursor-pointer whitespace-nowrap"
            >
              Batal
            </button>
            <button
              type="submit"
              style={{ backgroundColor: accent.hex }}
              className="px-5 py-2.5 text-sm font-medium text-white rounded-lg hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              Simpan Karya
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
