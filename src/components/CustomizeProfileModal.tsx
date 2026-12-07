import { useEffect, useState, type FormEvent } from 'react';
import { X, RotateCcw } from 'lucide-react';
import {
  ACCENT_PRESETS,
  DEFAULT_PROFILE,
  type AccentPresetKey,
  type BrandProfile,
} from '../data/brandData';

interface CustomizeProfileModalProps {
  isOpen: boolean;
  profile: BrandProfile;
  onSave: (updated: BrandProfile) => void;
  onReset: () => void;
  onClose: () => void;
}

export function CustomizeProfileModal({
  isOpen,
  profile,
  onSave,
  onReset,
  onClose,
}: CustomizeProfileModalProps) {
  const [draft, setDraft] = useState<BrandProfile>(profile);

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
    }
  }, [isOpen, profile]);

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
    onSave({
      ...draft,
      name: draft.name.trim() || DEFAULT_PROFILE.name,
      role: draft.role.trim() || DEFAULT_PROFILE.role,
      location: draft.location.trim() || DEFAULT_PROFILE.location,
      headline: draft.headline.trim() || DEFAULT_PROFILE.headline,
      leadCopy: draft.leadCopy.trim() || DEFAULT_PROFILE.leadCopy,
      email: draft.email.trim() || DEFAULT_PROFILE.email,
      availability: draft.availability.trim() || DEFAULT_PROFILE.availability,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-zinc-200">
          <div>
            <h2
              id="customize-modal-title"
              className="text-lg font-semibold text-zinc-950"
            >
              Sesuaikan Identitas Personal Branding
            </h2>
            <p className="text-xs text-zinc-500">
              Ubah nama, peran, bio, dan warna aksen sesuai profil Anda sendiri
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel penyesuaian"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="brand-name"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Nama Lengkap / Brand
              </label>
              <input
                id="brand-name"
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
            <div>
              <label
                htmlFor="brand-role"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Peran / Spesialisasi
              </label>
              <input
                id="brand-role"
                type="text"
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="brand-location"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Domisili
              </label>
              <input
                id="brand-location"
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
            <div>
              <label
                htmlFor="brand-email"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Email Publik
              </label>
              <input
                id="brand-email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="brand-headline"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Tajuk Utama (Hero Headline)
            </label>
            <input
              id="brand-headline"
              type="text"
              value={draft.headline}
              onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <label
              htmlFor="brand-lead"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Ringkasan Nilai Personal (Lead Copy)
            </label>
            <textarea
              id="brand-lead"
              rows={3}
              value={draft.leadCopy}
              onChange={(e) => setDraft({ ...draft, leadCopy: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 resize-none"
            />
          </div>

          <div>
            <label
              htmlFor="brand-availability"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Ketersediaan Kolaborasi
            </label>
            <input
              id="brand-availability"
              type="text"
              value={draft.availability}
              onChange={(e) => setDraft({ ...draft, availability: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-2">
              Warna Aksen Utama (10% Focal Budget)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(Object.keys(ACCENT_PRESETS) as AccentPresetKey[]).map((key) => {
                const preset = ACCENT_PRESETS[key];
                const active = draft.accent === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDraft({ ...draft, accent: key })}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-zinc-950 bg-zinc-50 text-zinc-950'
                        : 'border-zinc-200 text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: preset.hex }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-200">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 border border-zinc-200 rounded-lg hover:bg-zinc-50 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Kembalikan Default</span>
            </button>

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
                style={{ backgroundColor: ACCENT_PRESETS[draft.accent].hex }}
                className="px-5 py-2.5 text-sm font-medium text-white rounded-lg hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                Terapkan Perubahan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
