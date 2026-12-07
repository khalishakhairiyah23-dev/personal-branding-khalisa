import { useEffect, useState, type FormEvent } from 'react';
import { X, Check, Copy, MessageCircle } from 'lucide-react';
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_LINK,
  type AccentPreset,
} from '../data/brandData';

interface ContactModalProps {
  isOpen: boolean;
  email: string;
  brandName: string;
  initialSubject?: string;
  accent: AccentPreset;
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'Ilustrasi Karakter & Storytelling',
  'Desain Karakter Orisinal',
  'Animasi Pendek / Animatic',
  'Kolaborasi Kreatif Lainnya',
];

export function ContactModal({
  isOpen,
  email,
  brandName,
  initialSubject = '',
  accent,
  onClose,
}: ContactModalProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && initialSubject) {
      setMessage(`Halo ${brandName}, saya tertarik berdiskusi mengenai proyek serupa dengan "${initialSubject}".`);
    }
  }, [isOpen, initialSubject, brandName]);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMessage('Mohon lengkapi nama, alamat email, dan ringkasan kebutuhan Anda.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setErrorMessage('Mohon masukkan format alamat email yang valid.');
      return;
    }
    setErrorMessage('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setErrorMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-zinc-200 shadow-2xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200">
          <div>
            <h2
              id="contact-modal-title"
              className="text-lg font-semibold text-zinc-950"
            >
              Mulai Diskusi Kolaborasi
            </h2>
            <p className="text-xs text-zinc-500">
              Respons rata-rata dalam 1–2 hari kerja
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir kontak"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 space-y-5 text-center">
            <div
              style={{ backgroundColor: accent.softBg, color: accent.softText }}
              className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center"
            >
              <Check className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-zinc-950">
                Pesan Anda Telah Tercatat
              </h3>
              <p className="text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
                Terima kasih, <span className="font-medium text-zinc-900">{senderName}</span>. Ringkasan untuk topik <span className="font-medium text-zinc-900">{scope}</span> siap ditindaklanjuti ke <span className="font-mono text-xs">{email}</span>.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Halo ${brandName}, saya ${senderName}. Fokus: ${scope}. ${message}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim via WhatsApp</span>
              </a>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(`[Kolaborasi] ${scope} — ${senderName}`)}&body=${encodeURIComponent(message)}`}
                style={{ backgroundColor: accent.hex }}
                className="px-5 py-2.5 text-sm font-medium text-white rounded-lg hover:opacity-90 whitespace-nowrap"
              >
                Kirim via Email
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 text-sm font-medium text-zinc-700 border border-zinc-200 rounded-lg hover:bg-zinc-50 cursor-pointer whitespace-nowrap"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <div className="min-w-0">
                  <p className="text-xs text-emerald-800">WhatsApp langsung</p>
                  <p className="text-sm font-mono font-medium text-zinc-950 truncate">
                    {WHATSAPP_DISPLAY}
                  </p>
                </div>
                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Halo ${brandName}, saya tertarik berdiskusi mengenai proyek ilustrasi/animasi.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors shrink-0 whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat</span>
                </a>
              </div>

              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email langsung</p>
                  <p className="text-sm font-mono text-zinc-900 truncate">{email}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Contoh: Bima Santoso"
                  className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  Email Kerja
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="bima@perusahaan.id"
                  className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-700 mb-2">
                Fokus Kolaborasi
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SCOPE_OPTIONS.map((option) => {
                  const selected = scope === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setScope(option)}
                      style={
                        selected
                          ? { borderColor: accent.hex, backgroundColor: accent.softBg, color: accent.softText }
                          : undefined
                      }
                      className={`text-left px-3.5 py-2.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? ''
                          : 'border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Ceritakan Konteks &amp; Target Waktu
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Jelaskan singkat latar belakang proyek, tantangan utama, dan perkiraan jadwal peluncuran..."
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 resize-none"
              />
            </div>

            <p className="text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
              Catatan: Tidak menerima permintaan karya yang mengandung unsur tidak senonoh / NSFW / konten eksplisit.
            </p>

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
                Kirim Ringkasan Proyek
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
