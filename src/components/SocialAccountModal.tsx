import { useEffect, useState, type FormEvent } from 'react';
import { Trash2, X } from 'lucide-react';
import type { SocialAccountItem } from '../data/brandData';

interface SocialAccountModalProps {
  isOpen: boolean;
  editingItem: SocialAccountItem | null;
  onSave: (item: SocialAccountItem) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

const PLATFORM_OPTIONS = [
  'Instagram',
  'YouTube',
  'TikTok',
  'X (Twitter)',
  'Pixiv',
  'ArtStation',
  'Behance',
  'Facebook',
  'Threads',
  'Lainnya',
];

export function SocialAccountModal({
  isOpen,
  editingItem,
  onSave,
  onDelete,
  onClose,
}: SocialAccountModalProps) {
  const [platform, setPlatform] = useState('Instagram');
  const [handle, setHandle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        setPlatform(editingItem.platform);
        setHandle(editingItem.handle);
        setUrl(editingItem.url);
        setDescription(editingItem.description);
      } else {
        setPlatform('Instagram');
        setHandle('');
        setUrl('');
        setDescription('');
      }
      setError('');
    }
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedHandle = handle.trim();
    const trimmedUrl = url.trim();

    if (!trimmedHandle) {
      setError('Mohon isi nama pengguna (username/handle) akun sosial Anda.');
      return;
    }

    if (!trimmedUrl) {
      setError('Mohon masukkan tautan lengkap profil akun sosial Anda.');
      return;
    }

    const normalizedUrl = /^https?:\/\//i.test(trimmedUrl)
      ? trimmedUrl
      : `https://${trimmedUrl}`;

    onSave({
      id: editingItem ? editingItem.id : `social-${Date.now()}`,
      platform: platform.trim() || 'Sosial Media',
      handle: trimmedHandle,
      url: normalizedUrl,
      description:
        description.trim() ||
        `Ikuti karya dan pembaruan terbaru saya di ${platform}.`,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="social-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-zinc-200">
          <div>
            <h2
              id="social-modal-title"
              className="text-lg font-semibold text-zinc-950"
            >
              {editingItem ? 'Ubah Akun Sosial' : 'Tambah Akun Sosial'}
            </h2>
            <p className="text-xs text-zinc-500">
              Cantumkan tautan dan username profil agar pengunjung mudah terhubung
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela akun sosial"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="social-platform"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Platform
              </label>
              <select
                id="social-platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              >
                {PLATFORM_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="social-handle"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Username / Handle *
              </label>
              <input
                id="social-handle"
                type="text"
                value={handle}
                onChange={(e) => {
                  setHandle(e.target.value);
                  setError('');
                }}
                placeholder="@spiqziva"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="social-url"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Tautan Profil (URL) *
            </label>
            <input
              id="social-url"
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError('');
              }}
              placeholder="https://instagram.com/username_anda"
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <label
              htmlFor="social-desc"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Keterangan Singkat
            </label>
            <textarea
              id="social-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Contoh: Tempat saya mengunggah ilustrasi karakter dan proses sketsa."
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 resize-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-200">
            <div>
              {editingItem && onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    onDelete(editingItem.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-rose-700 border border-rose-200 rounded-lg hover:bg-rose-50 cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Akun</span>
                </button>
              )}
            </div>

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
                Simpan Akun
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
