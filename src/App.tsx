import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Film,
  Globe,
  Instagram,
  Layers,
  Maximize2,
  MessageCircle,
  Palette,
  Pencil,
  PenTool,
  Play,
  Plus,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  ACCENT_PRESETS,
  ANIMATIONS,
  ARTISTIC_FOCUSES,
  CREATIVE_APPS,
  CREATIVE_PROCESS,
  DEFAULT_PROFILE,
  ENGLISH_BRANDING_VIDEO,
  GALLERY_ARTWORKS,
  IPAS_PROJECT,
  PAI_QURAN_STUDY,
  SEMESTER_ASSIGNMENTS,
  SERVICES,
  SKILLS,
  SOCIAL_ACCOUNTS,
  SUBJECT_SECTIONS,
  WHATSAPP_DISPLAY,
  WHATSAPP_LINK,
  WHATSAPP_NUMBER,
  type AnimationItem,
  type ArtworkCategory,
  type BrandProfile,
  type GalleryArtwork,
  type IpasCustomResult,
  type SemesterAssignment,
  type SocialAccountItem,
  type SubjectFilter,
  type SubjectName,
} from './data/brandData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { AddGalleryWorkModal } from './components/AddGalleryWorkModal';
import { AddArtworkModal } from './components/AddArtworkModal';
import {
  GalleryLightboxModal,
  type LightboxWorkItem,
} from './components/GalleryLightboxModal';
import { AnimationLinkModal } from './components/AnimationLinkModal';
import { ContactModal } from './components/ContactModal';
import { CustomizeProfileModal } from './components/CustomizeProfileModal';
import { SocialAccountModal } from './components/SocialAccountModal';
import {
  ContactInvitationGraphic,
  GalleryHeaderOrnament,
  HeroStudioCurveGraphic,
  PortraitCornerReticles,
  SectionCrestDivider,
  SectionCurvedLineBackdrop,
  SkillCardCornerArc,
} from './components/PurpleGraphics';

const STORAGE_KEY = 'personal_branding_profile_v1';
const ANIMATIONS_STORAGE_KEY = 'personal_branding_animations_v1';
const SOCIAL_STORAGE_KEY = 'personal_branding_social_v1';
const CUSTOM_ARTWORKS_STORAGE_KEY = 'galeri_karya_custom_v1';
const CUSTOM_ASSIGNMENTS_STORAGE_KEY = 'semester_ganjil_custom_assignments_v1';
const IPAS_RESULT_STORAGE_KEY = 'ipas_project_result_v1';
const HERO_PORTRAIT_PATH =
  './assets/aistudio/portrait_khalisha_cropped.jpg';

function normalizeAssetPath(url: string): string {
  return url.startsWith('/assets/aistudio/') ? `.${url}` : url;
}

const MARQUEE_ITEMS = [
  'Strategi Merek',
  'Desain Produk',
  'Sistem Desain',
  'Arah Kreatif',
  'Riset Pengguna',
  'Tipografi Editorial',
];

function renderSocialIcon(platform: string) {
  const normalized = platform.toLowerCase();
  if (normalized.includes('instagram')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-xs shrink-0">
        <Instagram className="w-5 h-5" />
      </span>
    );
  }
  if (normalized.includes('youtube')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FF0000] text-white shadow-xs shrink-0">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 1.96 12a28.8 28.8 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22.04 12a28.8 28.8 0 0 0-.46-4.81ZM10 15.1V8.9l5.2 3.1L10 15.1Z" />
        </svg>
      </span>
    );
  }
  if (normalized.includes('tiktok')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#111111] shadow-xs shrink-0">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            d="M14.5 4v10.25a3.25 3.25 0 1 1-2.5-3.16"
            stroke="#25F4EE"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-0.7, -0.5)"
          />
          <path
            d="M14.5 4a4.2 4.2 0 0 0 4.2 4.2"
            stroke="#25F4EE"
            strokeWidth="2.1"
            strokeLinecap="round"
            transform="translate(-0.7, -0.5)"
          />
          <path
            d="M14.5 4v10.25a3.25 3.25 0 1 1-2.5-3.16"
            stroke="#FE2C55"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0.7, 0.5)"
          />
          <path
            d="M14.5 4a4.2 4.2 0 0 0 4.2 4.2"
            stroke="#FE2C55"
            strokeWidth="2.1"
            strokeLinecap="round"
            transform="translate(0.7, 0.5)"
          />
          <path
            d="M14.5 4v10.25a3.25 3.25 0 1 1-2.5-3.16M14.5 4a4.2 4.2 0 0 0 4.2 4.2"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  if (normalized.includes('x') || normalized.includes('twitter')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] text-white shadow-xs shrink-0">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-[18px] h-[18px]"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      </span>
    );
  }
  if (normalized.includes('facebook')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#1877F2] text-white shadow-xs shrink-0">
        <Globe className="w-5 h-5" />
      </span>
    );
  }
  if (normalized.includes('pixiv')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0096FA] text-white font-display font-bold text-lg shadow-xs shrink-0">
        P
      </span>
    );
  }
  if (normalized.includes('artstation')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#13AFF0] text-white font-display font-bold text-base shadow-xs shrink-0">
        AS
      </span>
    );
  }
  if (normalized.includes('behance')) {
    return (
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#1769FF] text-white font-display font-bold text-base shadow-xs shrink-0">
        Bē
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#A855F7] to-[#6B21A8] text-white shadow-xs shrink-0">
      <Globe className="w-5 h-5" />
    </span>
  );
}

export default function App() {
  const [profile, setProfile] = useState<BrandProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<BrandProfile>;
        if (parsed.name === 'Alya Prameswari') {
          parsed.name = DEFAULT_PROFILE.name;
        }
        if (
          parsed.role === 'Product Designer & Brand Strategist' ||
          parsed.role === 'Ilustrator & Desain Karakter'
        ) {
          parsed.role = DEFAULT_PROFILE.role;
        }
        if (parsed.location === 'Jakarta, Indonesia') {
          parsed.location = DEFAULT_PROFILE.location;
        }
        if (
          parsed.headline ===
          'Merancang identitas digital yang jernih dan berkarakter.'
        ) {
          parsed.headline = DEFAULT_PROFILE.headline;
        }
        if (parsed.leadCopy?.startsWith('Membantu pendiri usaha')) {
          parsed.leadCopy = DEFAULT_PROFILE.leadCopy;
        }
        if (
          parsed.aboutHeading?.startsWith(
            'Kepercayaan dibangun dari konsistensi'
          )
        ) {
          parsed.aboutHeading = DEFAULT_PROFILE.aboutHeading;
        }
        if (
          parsed.aboutParagraphs?.[0]?.startsWith(
            'Selama delapan tahun terakhir'
          )
        ) {
          parsed.aboutParagraphs = DEFAULT_PROFILE.aboutParagraphs;
        }
        if (parsed.email === 'halo@alyaprameswari.id') {
          parsed.email = DEFAULT_PROFILE.email;
        }
        if (parsed.accent === 'cobalt') {
          parsed.accent = 'violet';
        }
        return { ...DEFAULT_PROFILE, ...parsed };
      }
    } catch {
      // Ignore storage read errors and fall back to default profile
    }
    return DEFAULT_PROFILE;
  });

  const [animations, setAnimations] = useState<AnimationItem[]>(() => {
    try {
      const saved = localStorage.getItem(ANIMATIONS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AnimationItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item) => ({
            ...item,
            thumbnail: normalizeAssetPath(item.thumbnail),
          }));
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return ANIMATIONS;
  });

  const [customArtworks, setCustomArtworks] = useState<GalleryArtwork[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_ARTWORKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GalleryArtwork[];
        if (Array.isArray(parsed)) {
          return parsed.map((item) => ({
            ...item,
            image: normalizeAssetPath(item.image),
          }));
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [socialAccounts, setSocialAccounts] = useState<SocialAccountItem[]>(
    () => {
      try {
        const saved = localStorage.getItem(SOCIAL_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as SocialAccountItem[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch {
        // Ignore storage read errors
      }
      return SOCIAL_ACCOUNTS;
    }
  );

  const [customAssignments, setCustomAssignments] = useState<
    SemesterAssignment[]
  >(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_ASSIGNMENTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Array<
          Omit<SemesterAssignment, 'subject'> & { subject: string }
        >;
        if (Array.isArray(parsed)) {
          return parsed.map((item) => ({
            ...item,
            image: normalizeAssetPath(item.image),
            secondaryImage: item.secondaryImage
              ? normalizeAssetPath(item.secondaryImage)
              : undefined,
            galleryItems: item.galleryItems?.map((sub) => ({
              ...sub,
              image: normalizeAssetPath(sub.image),
            })),
            subject: (item.subject === 'DDK 4'
              ? 'Seni Budaya'
              : item.subject) as SubjectName,
          }));
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [artworkFilter, setArtworkFilter] = useState<ArtworkCategory>('Semua');
  const [umumFilter, setUmumFilter] = useState<SubjectFilter>('Semua');
  const [produktifFilter, setProduktifFilter] =
    useState<SubjectFilter>('Semua');
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [hoveredWorkId, setHoveredWorkId] = useState<string | null>(null);
  const [addArtworkOpen, setAddArtworkOpen] = useState(false);
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const [defaultTaskSubject, setDefaultTaskSubject] =
    useState<SubjectName>('PAI');
  const [animModalOpen, setAnimModalOpen] = useState(false);
  const [editingAnimation, setEditingAnimation] =
    useState<AnimationItem | null>(null);
  const [socialModalOpen, setSocialModalOpen] = useState(false);
  const [editingSocial, setEditingSocial] =
    useState<SocialAccountItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactInitialSubject, setContactInitialSubject] = useState('');
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [waCopied, setWaCopied] = useState(false);

  const [ipasResult, setIpasResult] = useState<IpasCustomResult>(() => {
    try {
      const saved = localStorage.getItem(IPAS_RESULT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as IpasCustomResult;
        if (parsed && typeof parsed.title === 'string') {
          const isOldPlaceholder =
            parsed.title === 'Hasil Akhir Animasi Edukasi IPAS' &&
            parsed.summary?.startsWith('Bagian ini disiapkan');
          if (isOldPlaceholder) {
            return IPAS_PROJECT.defaultResult;
          }
          const rawVideoUrl = parsed.videoUrl ?? IPAS_PROJECT.defaultResult.videoUrl;
          return {
            ...IPAS_PROJECT.defaultResult,
            ...parsed,
            videoUrl: rawVideoUrl ? normalizeAssetPath(rawVideoUrl) : undefined,
            mediaUrl: parsed.mediaUrl
              ? normalizeAssetPath(parsed.mediaUrl)
              : undefined,
          };
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return IPAS_PROJECT.defaultResult;
  });
  const [editingIpasResult, setEditingIpasResult] = useState(false);
  const [ipasDraftTitle, setIpasDraftTitle] = useState(
    IPAS_PROJECT.defaultResult.title
  );
  const [ipasDraftSummary, setIpasDraftSummary] = useState(
    IPAS_PROJECT.defaultResult.summary
  );
  const [ipasDraftExternalUrl, setIpasDraftExternalUrl] = useState('');
  const [ipasDraftMediaUrl, setIpasDraftMediaUrl] = useState('');

  const accent = ACCENT_PRESETS[profile.accent] ?? ACCENT_PRESETS.violet;

  const skillIcons = [Palette, Film, PenTool, Sparkles, Layers, Zap];

  const allArtworks = useMemo(
    () => [...GALLERY_ARTWORKS, ...customArtworks],
    [customArtworks]
  );

  const filteredArtworks = useMemo(() => {
    if (artworkFilter === 'Semua') return allArtworks;
    return allArtworks.filter((item) => item.category === artworkFilter);
  }, [allArtworks, artworkFilter]);

  const allAssignments = useMemo(
    () => [...SEMESTER_ASSIGNMENTS, ...customAssignments],
    [customAssignments]
  );

  const umumSubjects = useMemo(
    () => SUBJECT_SECTIONS.filter((sec) => sec.category === 'umum'),
    []
  );

  const produktifSubjects = useMemo(
    () => SUBJECT_SECTIONS.filter((sec) => sec.category === 'produktif'),
    []
  );

  const visibleUmumSections = useMemo(() => {
    if (umumFilter === 'Semua') return umumSubjects;
    return umumSubjects.filter((sec) => sec.subject === umumFilter);
  }, [umumSubjects, umumFilter]);

  const visibleProduktifSections = useMemo(() => {
    if (produktifFilter === 'Semua') return produktifSubjects;
    return produktifSubjects.filter((sec) => sec.subject === produktifFilter);
  }, [produktifSubjects, produktifFilter]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage write errors
    }
    document.title = `${profile.name} — Personal Branding & Portfolio`;
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(ANIMATIONS_STORAGE_KEY, JSON.stringify(animations));
    } catch {
      // Ignore storage write errors
    }
  }, [animations]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOM_ARTWORKS_STORAGE_KEY,
        JSON.stringify(customArtworks)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [customArtworks]);

  useEffect(() => {
    try {
      localStorage.setItem(SOCIAL_STORAGE_KEY, JSON.stringify(socialAccounts));
    } catch {
      // Ignore storage write errors
    }
  }, [socialAccounts]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOM_ASSIGNMENTS_STORAGE_KEY,
        JSON.stringify(customAssignments)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [customAssignments]);

  const handleAddArtwork = (artwork: GalleryArtwork) => {
    setCustomArtworks((prev) => [...prev, artwork]);
  };

  const handleDeleteCustomArtwork = (id: string) => {
    setCustomArtworks((prev) => prev.filter((item) => item.id !== id));
    setActiveWorkId((prev) => (prev === id ? null : prev));
  };

  const handleAddAssignment = (assignment: SemesterAssignment) => {
    setCustomAssignments((prev) => [...prev, assignment]);
  };

  const handleDeleteCustomAssignment = (id: string) => {
    setCustomAssignments((prev) => prev.filter((item) => item.id !== id));
    setActiveWorkId((prev) => (prev === id ? null : prev));
  };

  const handleSaveAnimation = (savedItem: AnimationItem) => {
    setAnimations((prev) => {
      const exists = prev.some((item) => item.id === savedItem.id);
      if (exists) {
        return prev.map((item) =>
          item.id === savedItem.id ? savedItem : item
        );
      }
      return [savedItem, ...prev];
    });
  };

  const handleDeleteAnimation = (id: string) => {
    setAnimations((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveSocial = (savedItem: SocialAccountItem) => {
    setSocialAccounts((prev) => {
      const exists = prev.some((item) => item.id === savedItem.id);
      if (exists) {
        return prev.map((item) =>
          item.id === savedItem.id ? savedItem : item
        );
      }
      return [...prev, savedItem];
    });
  };

  const handleDeleteSocial = (id: string) => {
    setSocialAccounts((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    try {
      localStorage.setItem(IPAS_RESULT_STORAGE_KEY, JSON.stringify(ipasResult));
    } catch {
      // Ignore storage write errors
    }
  }, [ipasResult]);

  const ipasLightboxItems = useMemo<LightboxWorkItem[]>(() => {
    const toolItems: LightboxWorkItem[] = IPAS_PROJECT.tools.map((tool) => ({
      id: tool.id,
      title: tool.name,
      medium: tool.role,
      year: '2026',
      image: tool.image,
      imageAlt: tool.imageAlt,
      description: tool.description,
      subject: 'Proyek IPAS',
      category: tool.order,
    }));

    const processItems: LightboxWorkItem[] = IPAS_PROJECT.processPhotos.map(
      (photo) => ({
        id: photo.id,
        title: photo.title,
        medium: photo.medium,
        year: photo.year,
        image: photo.image,
        imageAlt: photo.imageAlt,
        description: photo.description,
        subject: 'Proyek IPAS',
        category: photo.stepLabel,
      })
    );

    const items = [...toolItems, ...processItems];

    if (ipasResult.mediaUrl) {
      items.push({
        id: 'ipas-hasil-akhir-media',
        title: ipasResult.title,
        medium: 'Hasil Akhir IPAS',
        year: '2026',
        image: ipasResult.mediaUrl,
        imageAlt: ipasResult.title,
        description: ipasResult.summary,
        subject: 'Proyek IPAS',
        category: 'Tahap 06 · Hasil',
      });
    }

    return items;
  }, [ipasResult]);

  const handleOpenIpasEditor = () => {
    setIpasDraftTitle(ipasResult.title);
    setIpasDraftSummary(ipasResult.summary);
    setIpasDraftExternalUrl(ipasResult.externalUrl ?? '');
    setIpasDraftMediaUrl(ipasResult.mediaUrl ?? '');
    setEditingIpasResult(true);
  };

  const handleIpasMediaUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setIpasDraftMediaUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveIpasResult = (event: React.FormEvent) => {
    event.preventDefault();
    setIpasResult({
      title: ipasDraftTitle.trim() || IPAS_PROJECT.defaultResult.title,
      summary: ipasDraftSummary.trim() || IPAS_PROJECT.defaultResult.summary,
      videoUrl: ipasResult.videoUrl ?? IPAS_PROJECT.defaultResult.videoUrl,
      mediaUrl: ipasDraftMediaUrl.trim() || undefined,
      externalUrl: ipasDraftExternalUrl.trim() || undefined,
    });
    setEditingIpasResult(false);
  };

  const handleResetIpasResult = () => {
    setIpasResult(IPAS_PROJECT.defaultResult);
    setEditingIpasResult(false);
  };

  const isArtworkActive = useMemo(
    () => allArtworks.some((item) => item.id === activeWorkId),
    [allArtworks, activeWorkId]
  );

  const isIpasActive = useMemo(
    () => ipasLightboxItems.some((item) => item.id === activeWorkId),
    [ipasLightboxItems, activeWorkId]
  );

  const lightboxList: LightboxWorkItem[] = isArtworkActive
    ? allArtworks
    : isIpasActive
      ? ipasLightboxItems
      : allAssignments;

  const activeWorkIndex = useMemo(
    () => lightboxList.findIndex((item) => item.id === activeWorkId),
    [lightboxList, activeWorkId]
  );
  const activeWork =
    activeWorkIndex >= 0 ? lightboxList[activeWorkIndex] : null;

  const handlePrevWork = () => {
    if (lightboxList.length === 0 || activeWorkIndex < 0) return;
    const prevIndex =
      (activeWorkIndex - 1 + lightboxList.length) % lightboxList.length;
    setActiveWorkId(lightboxList[prevIndex].id);
  };

  const handleNextWork = () => {
    if (lightboxList.length === 0 || activeWorkIndex < 0) return;
    const nextIndex = (activeWorkIndex + 1) % lightboxList.length;
    setActiveWorkId(lightboxList[nextIndex].id);
  };

  const handleDeleteLightboxItem = (id: string) => {
    if (isArtworkActive) {
      handleDeleteCustomArtwork(id);
    } else if (!isIpasActive) {
      handleDeleteCustomAssignment(id);
    }
  };

  const handleOpenContact = (subject = '') => {
    setContactInitialSubject(subject);
    setContactOpen(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyWa = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER);
      setWaCopied(true);
      setTimeout(() => setWaCopied(false), 2000);
    } catch {
      setWaCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbff] text-zinc-950 flex flex-col relative overflow-x-clip">
      <Header
        brandName={profile.name}
        accent={accent}
        onOpenContact={() => handleOpenContact()}
      />

      <main className="flex-1">
        {/* Hero Split */}
        <section
          id="beranda"
          className="relative overflow-hidden"
        >
          {/* Soft blurred radial gradient orbs (top-right blue, bottom-left purple) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,#2563EB_0%,transparent_70%)] opacity-[0.14] blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,#7C3AED_0%,transparent_70%)] opacity-[0.12] blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-blue-dot-grid opacity-55 [mask-image:radial-gradient(ellipse_70%_70%_at_75%_40%,black,transparent)]"
          />
          <HeroStudioCurveGraphic />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between py-2">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-8 h-[2px] bg-gradient-to-r from-[#A855F7] via-[#6366F1] to-[#2563EB] shrink-0"
                    />
                    <p className="text-sm font-medium text-blue-950/80">
                      {profile.role}
                      <span aria-hidden="true" className="mx-2 text-blue-400">
                        ·
                      </span>
                      {profile.location}
                    </p>
                  </div>

                  <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-zinc-950 text-balance max-w-2xl">
                    {profile.headline}
                  </h1>

                  <p className="text-base md:text-lg text-zinc-600 leading-[1.65] max-w-[60ch]">
                    {profile.leadCopy}
                  </p>
                </div>

                <div className="pt-8 space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleOpenContact()}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-b from-[#A855F7] via-[#7E22CE] to-[#581C87] hover:from-[#B66CF9] hover:via-[#8B2CE0] hover:to-[#6B21A8] border border-purple-300/40 shadow-[inset_0_2px_6px_rgba(243,232,255,0.55),0_4px_14px_-2px_rgba(126,34,206,0.35)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
                    >
                      <span>Mulai Kolaborasi</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href="#pelajaran-umum"
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-blue-950 bg-white border border-blue-200 rounded-lg hover:bg-blue-50/75 hover:border-blue-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      Lihat Lampiran Tugas
                    </a>

                    <button
                      type="button"
                      onClick={() => setCustomizeOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-700 hover:text-blue-950 underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Sesuaikan Profil</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-zinc-700">
                    <span>{profile.email}</span>
                    <span aria-hidden="true" className="text-purple-300">
                      ·
                    </span>
                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Halo ${profile.name}, saya tertarik untuk berdiskusi mengenai proyek ilustrasi/animasi.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-4 font-medium"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-300/45 via-purple-200/30 to-sky-200/25 blur-2xl -z-10"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-blue-300/70 bg-blue-100/35 -z-10"
                />
                <PortraitCornerReticles />
                <div className="relative overflow-hidden rounded-2xl border border-blue-200/90 bg-zinc-100 aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[460px] shadow-[0_24px_60px_-20px_rgba(37,99,235,0.22)]">
                  <ResilientImage
                    src={HERO_PORTRAIT_PATH}
                    alt={`Potret ${profile.name}`}
                    fallbackTitle={profile.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-b border-blue-200/65 bg-gradient-to-r from-purple-50/75 via-[#F0F7FF] to-purple-50/75 py-3.5 select-none"
        >
          <div className="animate-editorial-marquee text-xs font-medium text-blue-950/75 tracking-wide">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (label, index) => (
                <span key={index} className="inline-flex items-center whitespace-nowrap">
                  <span className="px-4">{label}</span>
                  <span className={index % 2 === 0 ? 'text-blue-500' : 'text-purple-400'}>
                    ·
                  </span>
                </span>
              )
            )}
          </div>
        </div>

        {/* Tentang & Filosofi Kerja */}
        <section
          id="tentang"
          className="relative overflow-hidden bg-gradient-to-b from-white via-[#F6F8FF]/85 to-white"
        >
          <SectionCurvedLineBackdrop variant="wave" />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-5 space-y-4">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-purple-700">
                  <span
                    aria-hidden="true"
                    className="w-4 h-[2px] bg-gradient-to-r from-[#9333EA] to-[#2563EB]"
                  />
                  <span>Tentang &amp; Pendekatan</span>
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-zinc-950 text-balance leading-snug">
                  {profile.aboutHeading}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base text-zinc-600 leading-[1.7] max-w-[65ch]">
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Keahlian & Kompetensi */}
            <div className="mt-14 pt-12 border-t border-blue-200/70 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                    <span
                      aria-hidden="true"
                      className="w-4 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                    />
                    <span>Keahlian &amp; Kompetensi</span>
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-950">
                    Kemampuan utama dalam ilustrasi, animasi, dan desain grafis.
                  </h3>
                </div>
                <p className="text-xs text-blue-700/85 font-medium">
                  Ilustrasi · Animasi · Desain Komunikasi Visual
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {SKILLS.map((skill, idx) => {
                  const Icon = skillIcons[idx % skillIcons.length];
                  const isBlueTone = idx % 2 === 1;
                  return (
                    <div
                      key={skill.title}
                      className={`group card-gradient-border relative overflow-hidden p-6 rounded-2xl bg-white/95 transition-all duration-200 space-y-3 ${
                        isBlueTone
                          ? 'hover:shadow-[0_12px_30px_-14px_rgba(37,99,235,0.22)]'
                          : 'hover:shadow-[0_12px_30px_-14px_rgba(126,34,206,0.2)]'
                      }`}
                    >
                      <SkillCardCornerArc tone={isBlueTone ? 'blue' : 'purple'} />
                      <div className="relative flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${
                            isBlueTone
                              ? 'bg-blue-50 text-blue-700 border-blue-200/80'
                              : 'bg-purple-100/80 text-purple-700 border-purple-200/70'
                          }`}
                        >
                          <Icon className="w-[18px] h-[18px]" />
                        </span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isBlueTone ? 'text-blue-500/85' : 'text-purple-500/80'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display text-base font-semibold text-zinc-950">
                          {skill.title}
                        </h4>
                        <p
                          className={`text-xs font-medium ${
                            isBlueTone ? 'text-blue-700' : 'text-purple-700'
                          }`}
                        >
                          {skill.tools}
                        </p>
                      </div>
                      <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <SectionCrestDivider />

        {/* Section 1: Pelajaran Umum */}
        <section
          id="pelajaran-umum"
          className="relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.08),transparent_70%)]"
          />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                  <span
                    aria-hidden="true"
                    className="w-4 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                  />
                  <span>Tugas Semester Ganjil · Bagian 01</span>
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                  Pelajaran Umum
                </h2>
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                  Kumpulan tugas mata pelajaran umum selama semester ganjil—lengkap dengan foto tugas dan deskripsi pengerjaan di bawah setiap foto.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <GalleryHeaderOrnament />
                <button
                  type="button"
                  onClick={() => {
                    setDefaultTaskSubject(
                      umumFilter === 'Semua' ? 'PAI' : umumFilter
                    );
                    setAddTaskOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-blue-900 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Tugas Umum</span>
                </button>
              </div>
            </div>

            {/* Filter Mata Pelajaran Umum */}
            <div
              role="tablist"
              aria-label="Filter mata pelajaran umum"
              className="mb-12 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F3F5FC] border border-blue-200/65 w-fit max-w-full"
            >
              {(['Semua', ...umumSubjects.map((s) => s.subject)] as SubjectFilter[]).map(
                (subjectOption) => {
                  const isActive = umumFilter === subjectOption;
                  const umumSubjectSet = new Set(umumSubjects.map((s) => s.subject));
                  const count =
                    subjectOption === 'Semua'
                      ? allAssignments.filter((item) => umumSubjectSet.has(item.subject)).length + 2
                      : allAssignments.filter((item) => item.subject === subjectOption).length +
                        (subjectOption === 'PAI' || subjectOption === 'Bahasa Inggris' ? 1 : 0);
                  return (
                    <button
                      key={subjectOption}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setUmumFilter(subjectOption)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-zinc-950 shadow-xs border border-blue-200/80'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      <span>
                        {subjectOption === 'Semua' ? 'Semua Pelajaran Umum' : subjectOption}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-blue-700' : 'text-zinc-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                }
              )}
            </div>

            {/* Daftar Bagian Mata Pelajaran Umum */}
            <div className="space-y-14">
              {visibleUmumSections.map((section) => {
                const subjectTasks = allAssignments.filter(
                  (item) => item.subject === section.subject
                );
                const isBlueSection = section.tone === 'blue';
                const hasWideMultiPanel = subjectTasks.some(
                  (t) => (t.galleryItems?.length ?? 0) >= 3
                );
                const gridColumnsClass = hasWideMultiPanel
                  ? 'grid-cols-1 md:grid-cols-2'
                  : subjectTasks.length >= 3
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 md:grid-cols-2';

                return (
                  <div
                    key={section.subject}
                    className="space-y-6 pt-8 border-t border-blue-200/60 first:pt-0 first:border-t-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-950">
                          <span
                            className={`font-mono text-base mr-2.5 tabular-nums ${
                              isBlueSection ? 'text-blue-600' : 'text-purple-600'
                            }`}
                          >
                            {section.number}
                          </span>
                          {section.subject}
                        </h3>
                        <p className="text-sm text-zinc-600">
                          {section.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                          {section.subject === 'PAI'
                            ? `${subjectTasks.length + 1} Materi & Tugas`
                            : section.subject === 'Bahasa Inggris'
                              ? `${subjectTasks.length + 1} Video & Tugas`
                              : `${subjectTasks.length} Tugas`}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDefaultTaskSubject(section.subject);
                            setAddTaskOpen(true);
                          }}
                          className={`inline-flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            isBlueSection
                              ? 'text-blue-700 hover:text-blue-900'
                              : 'text-purple-700 hover:text-purple-900'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Tambah Tugas {section.subject}</span>
                        </button>
                      </div>
                    </div>

                    {section.subject === 'PAI' && (
                      <article className="card-gradient-border rounded-2xl bg-gradient-to-br from-[#F5F8FF] via-white to-[#FAF7FF] p-6 md:p-8 space-y-6 shadow-[0_12px_30px_-16px_rgba(37,99,235,0.16)]">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-200/60 pb-4">
                          <div className="space-y-1">
                            <p className="font-mono text-xs font-medium text-blue-700">
                              {PAI_QURAN_STUDY.surahName}
                            </p>
                            <h4 className="font-display text-lg md:text-xl font-semibold text-zinc-950">
                              {PAI_QURAN_STUDY.topic}
                            </h4>
                          </div>
                          <span className="text-xs font-medium text-purple-700 shrink-0">
                            Ayat Al-Qur&apos;an · Arab, Latin &amp; Arti
                          </span>
                        </div>

                        <div className="rounded-xl border border-blue-200/70 bg-white/95 p-5 md:p-6">
                          <p
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-2xl md:text-3xl leading-[2.2] text-right text-zinc-950"
                          >
                            {PAI_QURAN_STUDY.arabic}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <p className="font-mono text-[11px] font-medium text-blue-700 uppercase tracking-wider">
                              Bacaan Latin
                            </p>
                            <p className="text-sm md:text-base italic text-zinc-800 leading-relaxed">
                              {PAI_QURAN_STUDY.latin}
                            </p>
                          </div>

                          <div className="space-y-2">
                            <p className="font-mono text-[11px] font-medium text-purple-700 uppercase tracking-wider">
                              Artinya
                            </p>
                            <p className="text-sm md:text-base text-zinc-700 leading-relaxed">
                              &ldquo;{PAI_QURAN_STUDY.translation}&rdquo;
                            </p>
                          </div>
                        </div>

                        <div className="pt-5 border-t border-blue-200/60 space-y-3">
                          <p className="text-xs font-semibold text-zinc-900">
                            Kandungan Makna Etos Kerja dalam QS. At-Taubah 9:105:
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {PAI_QURAN_STUDY.workEthicPoints.map((point, idx) => (
                              <div
                                key={point.title}
                                className="rounded-xl border border-zinc-200/80 bg-white/90 p-4 space-y-1.5"
                              >
                                <p className="font-mono text-[11px] font-medium text-blue-700 tabular-nums">
                                  0{idx + 1}. {point.title}
                                </p>
                                <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
                                  {point.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </article>
                    )}

                    {section.subject === 'Bahasa Inggris' && (
                      <article className="card-gradient-border rounded-2xl bg-gradient-to-br from-[#F5F8FF] via-white to-[#FAF7FF] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_12px_30px_-16px_rgba(37,99,235,0.16)]">
                        <div className="lg:col-span-6">
                          <div className="overflow-hidden rounded-xl border border-blue-200/80 bg-zinc-950 shadow-xs">
                            <video
                              controls
                              playsInline
                              preload="metadata"
                              src={ENGLISH_BRANDING_VIDEO.videoUrl}
                              aria-label={ENGLISH_BRANDING_VIDEO.title}
                              className="w-full aspect-video block bg-zinc-950"
                            >
                              Browser Anda tidak mendukung pemutar video HTML5.
                            </video>
                          </div>
                        </div>

                        <div className="lg:col-span-6 space-y-4">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-medium text-blue-700">
                              {ENGLISH_BRANDING_VIDEO.tag}
                            </span>
                            <span className="font-mono text-zinc-400 tabular-nums">
                              {ENGLISH_BRANDING_VIDEO.year}
                            </span>
                          </div>

                          <h4 className="font-display text-lg md:text-xl font-semibold tracking-tight text-zinc-950 text-balance">
                            {ENGLISH_BRANDING_VIDEO.title}
                          </h4>

                          <p className="text-sm text-zinc-600 leading-relaxed">
                            {ENGLISH_BRANDING_VIDEO.description}
                          </p>

                          <div className="pt-2 space-y-2.5 border-t border-blue-200/60">
                            {ENGLISH_BRANDING_VIDEO.highlights.map((item) => (
                              <div key={item.label} className="space-y-0.5">
                                <p className="text-xs font-semibold text-zinc-900">
                                  {item.label}
                                </p>
                                <p className="text-xs text-zinc-600 leading-relaxed">
                                  {item.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </article>
                    )}

                    {subjectTasks.length === 0 ? (
                      section.subject === 'PAI' ||
                      section.subject === 'Bahasa Inggris' ? null : (
                        <div className="card-gradient-border rounded-2xl bg-white/90 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <p className="text-sm text-zinc-600">
                            Belum ada foto tugas yang diunggah untuk mata pelajaran {section.subject}.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setDefaultTaskSubject(section.subject);
                              setAddTaskOpen(true);
                            }}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer ${
                              isBlueSection
                                ? 'text-blue-800 bg-blue-50/70 border-blue-200 hover:bg-blue-100/70'
                                : 'text-purple-800 bg-purple-50/70 border-purple-200 hover:bg-purple-100/70'
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Unggah Foto Tugas {section.subject}</span>
                          </button>
                        </div>
                      )
                    ) : (
                      <div className={`grid ${gridColumnsClass} gap-7`}>
                        {subjectTasks.map((task) => {
                          const isHovered = hoveredWorkId === task.id;
                          const cardShadow = isHovered
                            ? `0 20px 44px -14px rgba(${task.glowRgb}, 0.36), 0 0 0 1px rgba(${task.glowRgb}, 0.28)`
                            : `0 10px 26px -14px rgba(${task.glowRgb}, 0.20), 0 0 0 1px rgba(${task.glowRgb}, 0.14)`;
                          const imageDropShadow = isHovered
                            ? `drop-shadow(0 12px 22px rgba(${task.glowRgb}, 0.35))`
                            : `drop-shadow(0 6px 14px rgba(${task.glowRgb}, 0.18))`;
                          const frameAspect = task.aspectClass ?? 'aspect-[4/3]';
                          const galleryItems = task.galleryItems ?? [];
                          const hasGalleryItems = galleryItems.length > 0;
                          const cardSpanClass =
                            galleryItems.length >= 3 ? 'md:col-span-2' : '';

                          return (
                            <figure
                              key={task.id}
                              onMouseEnter={() => setHoveredWorkId(task.id)}
                              onMouseLeave={() =>
                                setHoveredWorkId((prev) =>
                                  prev === task.id ? null : prev
                                )
                              }
                              style={{ boxShadow: cardShadow }}
                              className={`group bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 ${cardSpanClass}`}
                            >
                              <button
                                type="button"
                                onClick={() => setActiveWorkId(task.id)}
                                aria-label={`Perbesar foto tugas ${task.title}`}
                                className="relative w-full overflow-hidden bg-zinc-50 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                              >
                                <div
                                  aria-hidden="true"
                                  style={{
                                    background: `radial-gradient(circle at 50% 50%, rgba(${task.glowRgb}, ${isHovered ? '0.20' : '0.10'}), transparent 74%)`,
                                  }}
                                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                                />
                                <div
                                  className={`relative w-full overflow-hidden flex items-center justify-center ${
                                    hasGalleryItems
                                      ? 'p-4 sm:p-5'
                                      : `p-4 ${frameAspect}`
                                  }`}
                                >
                                  <div
                                    style={{ filter: imageDropShadow }}
                                    className="w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]"
                                  >
                                    {hasGalleryItems ? (
                                      <div
                                        className={`grid w-full items-start ${
                                          galleryItems.length >= 3
                                            ? 'grid-cols-1 sm:grid-cols-3 gap-4'
                                            : 'grid-cols-2 gap-3'
                                        }`}
                                      >
                                        {galleryItems.map((subItem, idx) => (
                                          <div
                                            key={`${subItem.image}-${idx}`}
                                            className="flex flex-col items-center gap-2"
                                          >
                                            <ResilientImage
                                              src={subItem.image}
                                              alt={subItem.imageAlt}
                                              fallbackTitle={
                                                subItem.label || task.title
                                              }
                                              className="w-full aspect-[3/4] object-contain rounded-lg bg-white border border-zinc-200/70 p-1"
                                            />
                                            {subItem.label && (
                                              <span className="text-xs font-semibold text-zinc-800 text-center">
                                                {subItem.label}
                                              </span>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    ) : task.secondaryImage ? (
                                      <div className="grid grid-cols-2 gap-2.5 w-full h-full items-center">
                                        <ResilientImage
                                          src={task.image}
                                          alt={task.imageAlt}
                                          fallbackTitle={task.title}
                                          className="w-full h-full object-contain rounded-lg"
                                        />
                                        <ResilientImage
                                          src={task.secondaryImage}
                                          alt={task.secondaryImageAlt || task.imageAlt}
                                          fallbackTitle={task.title}
                                          className="w-full h-full object-contain rounded-lg"
                                        />
                                      </div>
                                    ) : (
                                      <ResilientImage
                                        src={task.image}
                                        alt={task.imageAlt}
                                        fallbackTitle={task.title}
                                        className="w-full h-full object-contain rounded-lg"
                                      />
                                    )}
                                  </div>
                                </div>

                                <span
                                  aria-hidden="true"
                                  className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/90 text-zinc-800 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                >
                                  <Maximize2 className="w-3.5 h-3.5" />
                                </span>
                              </button>

                              <figcaption
                                style={{
                                  borderTopColor: `rgba(${task.glowRgb}, 0.16)`,
                                }}
                                className="p-5 md:p-6 border-t bg-white flex-1 flex flex-col justify-between gap-3"
                              >
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                                    <span className="truncate font-medium text-blue-800/85">
                                      {task.subject}
                                      <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                                        ·
                                      </span>
                                      <span className="font-normal text-zinc-500">
                                        {task.medium}
                                      </span>
                                    </span>
                                    <span className="font-mono tabular-nums text-zinc-400 shrink-0">
                                      {task.year}
                                    </span>
                                  </div>

                                  <h4 className="font-display text-base md:text-lg font-semibold text-zinc-950 leading-snug">
                                    {task.title}
                                  </h4>

                                  <p className="text-sm text-zinc-600 leading-relaxed">
                                    {task.description}
                                  </p>
                                </div>
                              </figcaption>
                            </figure>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <SectionCrestDivider />

        {/* Section 2: Pelajaran Produktif */}
        <section
          id="pelajaran-produktif"
          className="relative overflow-hidden bg-gradient-to-b from-[#F5F8FF]/80 via-[#FAF7FF]/65 to-white"
        >
          <SectionCurvedLineBackdrop variant="arc" />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-purple-700">
                  <span
                    aria-hidden="true"
                    className="w-4 h-[2px] bg-gradient-to-r from-[#9333EA] to-[#2563EB]"
                  />
                  <span>Tugas Semester Ganjil · Bagian 02</span>
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                  Dasar kompetensi
                </h2>
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                  Dokumentasi tugas kejuruan Desain Komunikasi Visual (DKV) mulai dari perancangan identitas, teori warna, tipografi, hingga ilustrasi vektor dan poster.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDefaultTaskSubject(
                    produktifFilter === 'Semua'
                      ? 'DDK 1'
                      : produktifFilter
                  );
                  setAddTaskOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-purple-900 bg-white border border-purple-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Tugas Produktif</span>
              </button>
            </div>

            {/* Filter Mata Pelajaran Produktif */}
            <div
              role="tablist"
              aria-label="Filter mata pelajaran produktif"
              className="mb-12 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white/85 border border-purple-200/70 w-fit max-w-full"
            >
              {(['Semua', ...produktifSubjects.map((s) => s.subject)] as SubjectFilter[]).map(
                (subjectOption) => {
                  const isActive = produktifFilter === subjectOption;
                  const produktifSubjectSet = new Set(
                    produktifSubjects.map((s) => s.subject)
                  );
                  const count =
                    subjectOption === 'Semua'
                      ? allAssignments.filter((item) =>
                          produktifSubjectSet.has(item.subject)
                        ).length
                      : allAssignments.filter(
                          (item) => item.subject === subjectOption
                        ).length;
                  return (
                    <button
                      key={subjectOption}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setProduktifFilter(subjectOption)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FAF5FF] text-zinc-950 shadow-xs border border-purple-200/90'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      <span>
                        {subjectOption === 'Semua'
                          ? 'Semua Pelajaran Produktif'
                          : subjectOption}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-purple-700' : 'text-zinc-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                }
              )}
            </div>

            {/* Daftar Bagian Mata Pelajaran Produktif */}
            <div className="space-y-14">
              {visibleProduktifSections.map((section) => {
                const subjectTasks = allAssignments.filter(
                  (item) => item.subject === section.subject
                );
                const isBlueSection = section.tone === 'blue';
                const gridColumnsClass =
                  subjectTasks.length === 3 || subjectTasks.length >= 5
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 md:grid-cols-2';

                return (
                  <div
                    key={section.subject}
                    className="space-y-6 pt-8 border-t border-purple-200/60 first:pt-0 first:border-t-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-950">
                          <span
                            className={`font-mono text-base mr-2.5 tabular-nums ${
                              isBlueSection ? 'text-blue-600' : 'text-purple-600'
                            }`}
                          >
                            {section.number}
                          </span>
                          {section.subject}
                        </h3>
                        <p className="text-sm text-zinc-600">
                          {section.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                          {subjectTasks.length} Tugas
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDefaultTaskSubject(section.subject);
                            setAddTaskOpen(true);
                          }}
                          className={`inline-flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            isBlueSection
                              ? 'text-blue-700 hover:text-blue-900'
                              : 'text-purple-700 hover:text-purple-900'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Tambah Tugas {section.subject}</span>
                        </button>
                      </div>
                    </div>

                    {subjectTasks.length === 0 ? (
                      <div className="card-gradient-border rounded-2xl bg-white/90 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-sm text-zinc-600">
                          Belum ada foto tugas yang diunggah untuk mata pelajaran {section.subject}.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setDefaultTaskSubject(section.subject);
                            setAddTaskOpen(true);
                          }}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer ${
                            isBlueSection
                              ? 'text-blue-800 bg-blue-50/70 border-blue-200 hover:bg-blue-100/70'
                              : 'text-purple-800 bg-purple-50/70 border-purple-200 hover:bg-purple-100/70'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Unggah Foto Tugas {section.subject}</span>
                        </button>
                      </div>
                    ) : (
                      <div className={`grid ${gridColumnsClass} gap-7`}>
                        {subjectTasks.map((task) => {
                          const isHovered = hoveredWorkId === task.id;
                          const cardShadow = isHovered
                            ? `0 20px 44px -14px rgba(${task.glowRgb}, 0.36), 0 0 0 1px rgba(${task.glowRgb}, 0.28)`
                            : `0 10px 26px -14px rgba(${task.glowRgb}, 0.20), 0 0 0 1px rgba(${task.glowRgb}, 0.14)`;
                          const imageDropShadow = isHovered
                            ? `drop-shadow(0 12px 22px rgba(${task.glowRgb}, 0.35))`
                            : `drop-shadow(0 6px 14px rgba(${task.glowRgb}, 0.18))`;
                          const frameAspect = task.aspectClass ?? 'aspect-[4/3]';
                          const galleryItems = task.galleryItems ?? [];
                          const hasGalleryItems = galleryItems.length > 0;
                          const cardSpanClass =
                            galleryItems.length >= 3 ? 'md:col-span-2' : '';

                          return (
                            <figure
                              key={task.id}
                              onMouseEnter={() => setHoveredWorkId(task.id)}
                              onMouseLeave={() =>
                                setHoveredWorkId((prev) =>
                                  prev === task.id ? null : prev
                                )
                              }
                              style={{ boxShadow: cardShadow }}
                              className={`group bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 ${cardSpanClass}`}
                            >
                              <button
                                type="button"
                                onClick={() => setActiveWorkId(task.id)}
                                aria-label={`Perbesar foto tugas ${task.title}`}
                                className="relative w-full overflow-hidden bg-zinc-50 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
                              >
                                <div
                                  aria-hidden="true"
                                  style={{
                                    background: `radial-gradient(circle at 50% 50%, rgba(${task.glowRgb}, ${isHovered ? '0.20' : '0.10'}), transparent 74%)`,
                                  }}
                                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                                />
                                <div
                                  className={`relative w-full overflow-hidden flex items-center justify-center ${
                                    hasGalleryItems
                                      ? 'p-4 sm:p-5'
                                      : `p-4 ${frameAspect}`
                                  }`}
                                >
                                  <div
                                    style={{ filter: imageDropShadow }}
                                    className="w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]"
                                  >
                                    {hasGalleryItems ? (
                                      <div
                                        className={`grid w-full items-start ${
                                          galleryItems.length >= 3
                                            ? 'grid-cols-1 sm:grid-cols-3 gap-4'
                                            : 'grid-cols-2 gap-3'
                                        }`}
                                      >
                                        {galleryItems.map((subItem, idx) => (
                                          <div
                                            key={`${subItem.image}-${idx}`}
                                            className="flex flex-col items-center gap-2"
                                          >
                                            <ResilientImage
                                              src={subItem.image}
                                              alt={subItem.imageAlt}
                                              fallbackTitle={
                                                subItem.label || task.title
                                              }
                                              className="w-full aspect-[3/4] object-contain rounded-lg bg-white border border-zinc-200/70 p-1"
                                            />
                                            {subItem.label && (
                                              <span className="text-xs font-semibold text-zinc-800 text-center">
                                                {subItem.label}
                                              </span>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    ) : task.secondaryImage ? (
                                      <div className="grid grid-cols-2 gap-2.5 w-full h-full items-center">
                                        <ResilientImage
                                          src={task.image}
                                          alt={task.imageAlt}
                                          fallbackTitle={task.title}
                                          className="w-full h-full object-contain rounded-lg"
                                        />
                                        <ResilientImage
                                          src={task.secondaryImage}
                                          alt={task.secondaryImageAlt || task.imageAlt}
                                          fallbackTitle={task.title}
                                          className="w-full h-full object-contain rounded-lg"
                                        />
                                      </div>
                                    ) : (
                                      <ResilientImage
                                        src={task.image}
                                        alt={task.imageAlt}
                                        fallbackTitle={task.title}
                                        className="w-full h-full object-contain rounded-lg"
                                      />
                                    )}
                                  </div>
                                </div>

                                <span
                                  aria-hidden="true"
                                  className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/90 text-zinc-800 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                >
                                  <Maximize2 className="w-3.5 h-3.5" />
                                </span>
                              </button>

                              <figcaption
                                style={{
                                  borderTopColor: `rgba(${task.glowRgb}, 0.16)`,
                                }}
                                className="p-5 md:p-6 border-t bg-white flex-1 flex flex-col justify-between gap-3"
                              >
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                                    <span className="truncate font-medium text-purple-800/85">
                                      {task.subject}
                                      <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                                        ·
                                      </span>
                                      <span className="font-normal text-zinc-500">
                                        {task.medium}
                                      </span>
                                    </span>
                                    <span className="font-mono tabular-nums text-zinc-400 shrink-0">
                                      {task.year}
                                    </span>
                                  </div>

                                  <h4 className="font-display text-base md:text-lg font-semibold text-zinc-950 leading-snug">
                                    {task.title}
                                  </h4>

                                  <p className="text-sm text-zinc-600 leading-relaxed">
                                    {task.description}
                                  </p>
                                </div>
                              </figcaption>
                            </figure>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <SectionCrestDivider />

        {/* Bagian Proyek IPAS */}
        <section
          id="ipas"
          className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF]/70 to-white"
        >
          <SectionCurvedLineBackdrop variant="wave" />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24 space-y-12">
            {/* Heading */}
            <div className="space-y-3 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                <span
                  aria-hidden="true"
                  className="w-4 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                />
                <span>{IPAS_PROJECT.eyebrow}</span>
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                {IPAS_PROJECT.heading}
              </h2>
              <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                {IPAS_PROJECT.lead}
              </p>
            </div>

            {/* 01 Permasalahan, 02 Latar Belakang, 03 Solusi */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {IPAS_PROJECT.pillars.map((pillar) => {
                const isBlue = pillar.tone === 'blue';
                return (
                  <article
                    key={pillar.index}
                    className={`card-gradient-border p-6 md:p-7 rounded-2xl space-y-3 transition-shadow ${
                      isBlue
                        ? 'bg-[#F5F8FF]/85 hover:shadow-[0_14px_32px_-16px_rgba(37,99,235,0.22)]'
                        : 'bg-[#FAF7FF]/85 hover:shadow-[0_14px_32px_-16px_rgba(126,34,206,0.22)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isBlue ? 'text-blue-700' : 'text-purple-700'
                        }`}
                      >
                        {pillar.index} · {pillar.label}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-zinc-950 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* 04 Alat dan Aplikasi yang Digunakan */}
            <div className="card-gradient-border rounded-2xl bg-gradient-to-br from-[#F5F8FF]/90 via-white to-[#FAF7FF]/90 p-6 md:p-8 space-y-8 shadow-[0_14px_34px_-18px_rgba(37,99,235,0.16)]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-blue-200/60 pb-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                    04 · Alat dan Aplikasi yang Digunakan
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-950 text-balance">
                    {IPAS_PROJECT.toolsTitle}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {IPAS_PROJECT.toolsDescription}
                  </p>
                </div>
                <p className="text-xs font-medium text-purple-700 shrink-0">
                  Tablet · ibisPaint X · Alight Motion
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {IPAS_PROJECT.tools.map((tool) => {
                  const isBlueTool = tool.tone === 'blue';
                  return (
                    <figure
                      key={tool.id}
                      className="group bg-white rounded-xl border border-zinc-200/80 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.20)]"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveWorkId(tool.id)}
                        aria-label={`Perbesar ${tool.name}`}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-50 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        <ResilientImage
                          src={tool.image}
                          alt={tool.imageAlt}
                          fallbackTitle={tool.name}
                          className={
                            tool.fitMode === 'cover'
                              ? 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]'
                              : 'w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]'
                          }
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/90 text-zinc-800 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </button>

                      <figcaption className="p-5 border-t border-zinc-100 flex-1 flex flex-col justify-between gap-2 bg-white">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`font-mono text-[11px] font-medium tabular-nums ${
                                isBlueTool ? 'text-blue-700' : 'text-purple-700'
                              }`}
                            >
                              {tool.order}
                            </p>
                            <span className="text-[11px] font-medium text-zinc-500">
                              {tool.role}
                            </span>
                          </div>
                          <h4 className="font-display text-base font-semibold text-zinc-950 leading-snug">
                            {tool.name}
                          </h4>
                          <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
                            {tool.description}
                          </p>
                        </div>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>

            {/* 05 Proses Pembuatan */}
            <div className="card-gradient-border rounded-2xl bg-gradient-to-br from-white via-[#FAF7FF]/75 to-[#F5F8FF]/80 p-6 md:p-8 space-y-8 shadow-[0_14px_34px_-18px_rgba(99,102,241,0.16)]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-blue-200/60 pb-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="font-mono text-xs font-medium text-purple-700 tabular-nums">
                    05 · Proses Pembuatan
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-950 text-balance">
                    {IPAS_PROJECT.processTitle}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {IPAS_PROJECT.processDescription}
                  </p>
                </div>
                <p className="text-xs font-medium text-blue-700 shrink-0">
                  Video Timelapse &amp; Frame WIP
                </p>
              </div>

              {/* Video Proses Pengerjaan */}
              <div className="rounded-xl border border-purple-200/75 bg-white/95 p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-xl border border-purple-200/80 bg-zinc-950 shadow-xs">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      src={IPAS_PROJECT.processVideo.videoUrl}
                      aria-label={IPAS_PROJECT.processVideo.title}
                      className="w-full aspect-video block bg-zinc-950"
                    >
                      Browser Anda tidak mendukung pemutar video HTML5.
                    </video>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="font-mono text-xs font-medium text-purple-700">
                    {IPAS_PROJECT.processVideo.label}
                  </p>
                  <h4 className="font-display text-lg md:text-xl font-semibold text-zinc-950 leading-snug">
                    {IPAS_PROJECT.processVideo.title}
                  </h4>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {IPAS_PROJECT.processVideo.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {IPAS_PROJECT.processPhotos.map((photo) => (
                  <figure
                    key={photo.id}
                    className="group bg-white rounded-xl border border-zinc-200/80 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.20)]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveWorkId(photo.id)}
                      aria-label={`Perbesar ${photo.title}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-50 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <ResilientImage
                        src={photo.image}
                        alt={photo.imageAlt}
                        fallbackTitle={photo.title}
                        className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/90 text-zinc-800 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <figcaption className="p-5 border-t border-zinc-100 flex-1 flex flex-col justify-between gap-2 bg-white">
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] font-medium text-blue-700 tabular-nums">
                          {photo.stepLabel}
                        </p>
                        <h4 className="font-display text-base font-semibold text-zinc-950 leading-snug">
                          {photo.title}
                        </h4>
                        <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
                          {photo.description}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* 06 Hasil */}
            <div className="card-gradient-border rounded-2xl bg-gradient-to-br from-[#F5F8FF] via-white to-[#FAF5FF] p-6 md:p-8 shadow-[0_14px_34px_-18px_rgba(37,99,235,0.16)] space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-200/60 pb-5">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                    06 · Hasil
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-950 text-balance">
                    {ipasResult.title}
                  </h3>
                </div>

                {!editingIpasResult && (
                  <button
                    type="button"
                    onClick={handleOpenIpasEditor}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-blue-900 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors self-start whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Perbarui Hasil</span>
                  </button>
                )}
              </div>

              {!editingIpasResult && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="overflow-hidden rounded-xl border border-blue-200/80 bg-zinc-950 shadow-xs">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        src={
                          ipasResult.videoUrl ??
                          IPAS_PROJECT.defaultResult.videoUrl
                        }
                        aria-label={ipasResult.title}
                        className="w-full aspect-video block bg-zinc-950"
                      >
                        Browser Anda tidak mendukung pemutar video HTML5.
                      </video>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <p className="text-xs font-medium text-purple-700">
                      Film Animasi Pendek · Selesai &amp; Siap Tayang
                    </p>
                    <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                      {ipasResult.summary}
                    </p>
                    {ipasResult.externalUrl && (
                      <div className="pt-1">
                        <a
                          href={ipasResult.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 hover:text-purple-900 underline underline-offset-4"
                        >
                          <span>Lihat Tautan Tambahan</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {ipasResult.mediaUrl && !editingIpasResult && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setActiveWorkId('ipas-hasil-akhir-media')}
                    aria-label="Perbesar lampiran hasil akhir IPAS"
                    className="group relative block max-w-2xl overflow-hidden rounded-xl border border-blue-200/80 bg-white cursor-pointer"
                  >
                    <img
                      src={ipasResult.mediaUrl}
                      alt={ipasResult.title}
                      className="w-full h-auto max-h-[380px] object-contain"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/90 text-zinc-800 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              )}

              {editingIpasResult && (
                <form
                  onSubmit={handleSaveIpasResult}
                  className="mt-6 pt-6 border-t border-blue-200/60 space-y-4 max-w-2xl"
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ipas-result-title"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Judul Hasil
                    </label>
                    <input
                      id="ipas-result-title"
                      type="text"
                      value={ipasDraftTitle}
                      onChange={(e) => setIpasDraftTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ipas-result-summary"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Ringkasan Hasil Proyek
                    </label>
                    <textarea
                      id="ipas-result-summary"
                      rows={3}
                      value={ipasDraftSummary}
                      onChange={(e) => setIpasDraftSummary(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ipas-result-file"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Unggah Gambar Hasil (Opsional)
                      </label>
                      <input
                        id="ipas-result-file"
                        type="file"
                        accept="image/*"
                        onChange={handleIpasMediaUpload}
                        className="block w-full text-xs text-zinc-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border file:border-blue-200 file:bg-blue-50 file:text-blue-900 file:font-medium hover:file:bg-blue-100 cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="ipas-result-url"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Tautan Video / Drive (Opsional)
                      </label>
                      <input
                        id="ipas-result-url"
                        type="url"
                        placeholder="https://..."
                        value={ipasDraftExternalUrl}
                        onChange={(e) => setIpasDraftExternalUrl(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm text-zinc-950 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-b from-[#3B82F6] to-[#2563EB] rounded-lg cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Simpan Hasil</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingIpasResult(false)}
                      className="px-4 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 cursor-pointer"
                    >
                      Batal
                    </button>
                    {(ipasResult.mediaUrl || ipasResult.externalUrl) && (
                      <button
                        type="button"
                        onClick={handleResetIpasResult}
                        className="px-3 py-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
                      >
                        Reset ke Bawaan
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        <SectionCrestDivider />

        {/* Galeri Karya Pilihan */}
        <section
          id="galeri"
          className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF7FF]/55 to-white"
        >
          <SectionCurvedLineBackdrop variant="arc" />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-purple-700">
                  <span
                    aria-hidden="true"
                    className="w-4 h-[2px] bg-gradient-to-r from-[#7E22CE] to-[#2563EB]"
                  />
                  <span>Galeri Karya</span>
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                  Karya ilustrasi karakter, konsep visual, dan poster pilihan.
                </h2>
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                  Koleksi eksplorasi karakter orisinal, ilustrasi bercerita, dan desain poster—klik gambar mana pun untuk melihat detail resolusi penuh.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <GalleryHeaderOrnament />
                <button
                  type="button"
                  onClick={() => setAddArtworkOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-purple-900 bg-white border border-purple-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Karya</span>
                </button>
              </div>
            </div>

            {/* Filter Kategori Karya */}
            <div
              role="tablist"
              aria-label="Filter kategori galeri karya"
              className="mb-10 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F5F3FF]/85 border border-purple-200/70 w-fit max-w-full"
            >
              {(
                [
                  'Semua',
                  'Ilustrasi Karakter',
                  'Desain Karakter',
                  ...(allArtworks.some(
                    (item) => item.category === 'Poster & Editorial'
                  )
                    ? (['Poster & Editorial'] as ArtworkCategory[])
                    : []),
                ] as ArtworkCategory[]
              ).map((cat) => {
                const isActive = artworkFilter === cat;
                const count =
                  cat === 'Semua'
                    ? allArtworks.length
                    : allArtworks.filter((item) => item.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setArtworkFilter(cat)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-zinc-950 shadow-xs border border-purple-200/80'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <span>{cat === 'Semua' ? 'Semua Karya' : cat}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-purple-700' : 'text-zinc-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Grid Galeri Karya */}
            <div
              className={`grid gap-7 ${
                filteredArtworks.length === 3 || filteredArtworks.length >= 5
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filteredArtworks.map((work) => {
                const isHovered = hoveredWorkId === work.id;
                const cardShadow = isHovered
                  ? `0 20px 44px -14px rgba(${work.glowRgb}, 0.36), 0 0 0 1px rgba(${work.glowRgb}, 0.28)`
                  : `0 10px 26px -14px rgba(${work.glowRgb}, 0.20), 0 0 0 1px rgba(${work.glowRgb}, 0.14)`;
                const imageDropShadow = isHovered
                  ? `drop-shadow(0 12px 22px rgba(${work.glowRgb}, 0.35))`
                  : `drop-shadow(0 6px 14px rgba(${work.glowRgb}, 0.18))`;
                const frameAspect = work.aspectClass ?? 'aspect-[4/3]';

                return (
                  <figure
                    key={work.id}
                    onMouseEnter={() => setHoveredWorkId(work.id)}
                    onMouseLeave={() =>
                      setHoveredWorkId((prev) =>
                        prev === work.id ? null : prev
                      )
                    }
                    style={{ boxShadow: cardShadow }}
                    className="group bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveWorkId(work.id)}
                      aria-label={`Perbesar karya ${work.title}`}
                      className="relative w-full overflow-hidden bg-zinc-50 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          background: `radial-gradient(circle at 50% 50%, rgba(${work.glowRgb}, ${isHovered ? '0.20' : '0.10'}), transparent 74%)`,
                        }}
                        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      />
                      <div
                        className={`relative w-full overflow-hidden p-4 flex items-center justify-center ${frameAspect}`}
                      >
                        <div
                          style={{ filter: imageDropShadow }}
                          className="w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]"
                        >
                          <ResilientImage
                            src={work.image}
                            alt={work.imageAlt}
                            fallbackTitle={work.title}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/90 text-zinc-800 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <figcaption
                      style={{
                        borderTopColor: `rgba(${work.glowRgb}, 0.16)`,
                      }}
                      className="p-5 md:p-6 border-t bg-white flex-1 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                          <span className="truncate font-medium text-purple-800/85">
                            {work.category}
                            <span
                              aria-hidden="true"
                              className="mx-1.5 text-zinc-300"
                            >
                              ·
                            </span>
                            <span className="font-normal text-zinc-500">
                              {work.medium}
                            </span>
                          </span>
                          <span className="font-mono tabular-nums text-zinc-400 shrink-0">
                            {work.year}
                          </span>
                        </div>

                        <h3 className="font-display text-base md:text-lg font-semibold text-zinc-950 leading-snug">
                          {work.title}
                        </h3>

                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {work.description}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        <SectionCrestDivider />

        {/* Layanan (Editorial Numbering) */}
        <section
          id="layanan"
          className="relative overflow-hidden border-t border-blue-200/70 bg-gradient-to-b from-[#F5F8FF] via-[#FAF7FF] to-[#F5F8FF]"
        >
          <SectionCurvedLineBackdrop variant="sweep" />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                  <span
                    aria-hidden="true"
                    className="w-4 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                  />
                  <span>Cara Melayani &amp; Alur Komisi</span>
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                  Bagaimana saya membantu mewujudkan cerita dan karakter Anda.
                </h2>
              </div>
              <p className="text-sm text-zinc-600 max-w-sm">
                Setiap pesanan dikerjakan bertahap melalui diskusi konsep, persetujuan sketsa, hingga hasil akhir siap pakai.
              </p>
            </div>

            <div className="divide-y divide-blue-200/60 border-t border-b border-blue-200/60">
              {SERVICES.map((service, idx) => (
                <div
                  key={service.number}
                  className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-4 space-y-1.5">
                    <h3 className="font-display text-xl font-semibold text-zinc-950">
                      <span
                        className={`font-mono text-base mr-2.5 tabular-nums ${
                          idx % 2 === 1 ? 'text-blue-600' : 'text-purple-600'
                        }`}
                      >
                        {service.number}
                      </span>
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-600">{service.subtitle}</p>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="lg:col-span-3 space-y-2 lg:text-right">
                    <p className="text-xs font-mono text-blue-700/85 tabular-nums">
                      Estimasi {service.timeline}
                    </p>
                    <ul className="space-y-1 text-xs font-medium text-zinc-800">
                      {service.outputs.map((output) => (
                        <li key={output}>{output}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div
              role="note"
              aria-label="Batasan layanan dan ketentuan komisi"
              className="mt-10 rounded-2xl border border-rose-200 bg-rose-50/70 p-6 md:p-7 flex flex-col sm:flex-row items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-semibold text-zinc-950">
                  Peringatan &amp; Batasan Karya: Tidak Menerima Permintaan Karya Tidak Senonoh
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed max-w-3xl">
                  Demi menjaga kenyamanan, keamanan ruang berkarya, dan integritas artistik, saya <span className="font-semibold text-zinc-950">tidak menerima</span> permintaan ilustrasi, desain karakter, maupun animasi yang mengandung unsur tidak senonoh, pornografi (NSFW), eksploitasi, atau konten dewasa eksplisit dalam bentuk apa pun.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Proses Berkarya & Fokus Artistik */}
        <section className="relative overflow-hidden border-t border-blue-200/70 bg-white">
          <SectionCurvedLineBackdrop variant="arc" />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Creative Workflow */}
              <div className="lg:col-span-6 space-y-8">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                    <span
                      aria-hidden="true"
                      className="w-4 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                    />
                    <span>Proses Berkarya</span>
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-zinc-950">
                    Dari Sketsa Awal ke Gerak &amp; Emosi
                  </h2>
                </div>

                <div className="relative pl-6 space-y-7">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-purple-500 via-blue-500 to-sky-400"
                  />
                  {CREATIVE_PROCESS.map((item, idx) => {
                    const isBlueStep = idx % 2 === 1;
                    return (
                      <div key={item.step} className="relative space-y-1.5">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 ${
                            isBlueStep ? 'border-blue-600' : 'border-purple-600'
                          }`}
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-base font-semibold text-zinc-950">
                            <span
                              className={`font-mono text-xs mr-2 tabular-nums ${
                                isBlueStep ? 'text-blue-600' : 'text-purple-600'
                              }`}
                            >
                              {item.step}.
                            </span>
                            {item.title}
                          </h3>
                          <span
                            className={`text-xs font-medium whitespace-nowrap ${
                              isBlueStep ? 'text-blue-700/85' : 'text-purple-700/80'
                            }`}
                          >
                            {item.stage}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Artistic Focus & Mediums */}
              <div className="lg:col-span-6 space-y-8">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-purple-700">
                    <span
                      aria-hidden="true"
                      className="w-4 h-[2px] bg-gradient-to-r from-[#9333EA] to-[#2563EB]"
                    />
                    <span>Fokus Eksplorasi</span>
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-zinc-950">
                    Gaya, Medium &amp; Kekuatan Visual
                  </h2>
                </div>

                <div className="space-y-6">
                  {ARTISTIC_FOCUSES.map((focus, idx) => {
                    const isBlueFocus = idx % 2 === 1;
                    return (
                      <div
                        key={focus.title}
                        className={`card-gradient-border p-6 rounded-2xl transition-all space-y-2.5 ${
                          isBlueFocus
                            ? 'bg-[#F5F8FF]/90 hover:shadow-[0_12px_30px_-14px_rgba(37,99,235,0.20)]'
                            : 'bg-[#FAF7FF]/90 hover:shadow-[0_12px_30px_-14px_rgba(126,34,206,0.18)]'
                        }`}
                      >
                        <p
                          className={`text-xs font-medium ${
                            isBlueFocus ? 'text-blue-700' : 'text-purple-700'
                          }`}
                        >
                          {focus.medium}
                        </p>
                        <h3 className="font-display text-base md:text-lg font-semibold text-zinc-950">
                          {focus.title}
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {focus.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Behind the Scenes WIP: Karya Tradisional */}
            <div className="card-gradient-border mt-12 rounded-2xl bg-gradient-to-br from-[#EFF6FF] via-white to-[#FAF5FF] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_14px_34px_-18px_rgba(37,99,235,0.18)]">
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-xl border border-blue-200/80 bg-white shadow-xs">
                  <ResilientImage
                    src="./assets/aistudio/IMG-20261107-WA0077_6435c629.jpeg"
                    alt="Foto proses pembuatan karya tradisional adaptasi The Starry Night di buku gambar dengan pensil warna dan spidol"
                    fallbackTitle="Proses Karya Tradisional — Pensil Warna & Spidol"
                    className="w-full h-auto block"
                  />
                </figure>
              </div>

              <div className="lg:col-span-7 space-y-3.5">
                <p className="text-xs font-medium text-blue-700">
                  Di Balik Layar · Karya Tradisional (Pensil Warna &amp; Spidol)
                </p>
                <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-zinc-950 text-balance">
                  Proses Pembuatan Karya Tradisional
                </h3>
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed max-w-[60ch]">
                  Dokumentasi proses menggambar manual di atas buku gambar menggunakan pensil warna dan spidol—membangun arsiran berlapis untuk tekstur pusaran langit malam, siluet pohon cemara, serta detail perkampungan sebelum disempurnakan menjadi karya jadi.
                </p>
                <p className="text-xs font-medium text-blue-800/85 pt-1">
                  Sketsa Kertas · Pensil Warna &amp; Spidol · Arsiran Manual · Karya Tradisional
                </p>
              </div>
            </div>

            {/* Creative Applications Used */}
            <div className="mt-14 pt-12 border-t border-blue-200/70 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight text-zinc-950">
                  Aplikasi yang Digunakan dalam Proses Pembuatan
                </h3>
                <p className="text-xs text-blue-700 font-medium">
                  Menggambar · Tweening · Frame per Frame
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CREATIVE_APPS.map((app, idx) => {
                  const isBlueApp = idx === 0;
                  return (
                    <div
                      key={app.name}
                      className={`card-gradient-border p-5 rounded-2xl transition-colors flex items-start gap-4 ${
                        isBlueApp
                          ? 'bg-[#F5F8FF]/90'
                          : 'bg-[#FAF7FF]/90'
                      }`}
                    >
                      <div
                        className={`w-14 h-14 rounded-xl overflow-hidden border bg-white shrink-0 ${
                          isBlueApp ? 'border-blue-200/80' : 'border-purple-200/80'
                        }`}
                      >
                        <ResilientImage
                          src={app.icon}
                          alt={app.iconAlt}
                          fallbackTitle={app.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h4 className="font-display text-base font-semibold text-zinc-950">
                          {app.name}
                        </h4>
                        <p
                          className={`text-xs font-medium ${
                            isBlueApp ? 'text-blue-700' : 'text-purple-700'
                          }`}
                        >
                          {app.role}
                        </p>
                        <p className="text-xs text-zinc-600 leading-relaxed pt-0.5">
                          {app.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <SectionCrestDivider />

        {/* Galeri Animasi */}
        <section
          id="animasi"
          className="relative overflow-hidden border-t border-blue-200/70 bg-gradient-to-b from-[#EFF6FF] via-[#FAF7FF] to-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-blue-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_80%_15%,black,transparent)]"
          />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                  <span
                    aria-hidden="true"
                    className="w-4 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                  />
                  <span>Galeri Animasi</span>
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                  Karya animasi pendek dan studi gerak karakter.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingAnimation(null);
                  setAnimModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-blue-900 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Animasi</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {animations.map((anim) => (
                <article
                  key={anim.id}
                  className="group card-gradient-border bg-white rounded-2xl hover:shadow-[0_16px_36px_-16px_rgba(126,34,206,0.22)] transition-all duration-200 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <a
                      href={anim.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Tonton ${anim.title} di ${anim.platform}`}
                      className="relative block aspect-video w-full overflow-hidden bg-zinc-900"
                    >
                      <ResilientImage
                        src={anim.thumbnail}
                        alt={anim.thumbnailAlt}
                        fallbackTitle={anim.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end justify-between p-4">
                        <span className="text-xs font-medium text-white/95">
                          Tonton di {anim.platform}
                        </span>
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-b from-[#A855F7] via-[#7E22CE] to-[#581C87] text-white border border-purple-300/40 shadow-[inset_0_2px_6px_rgba(243,232,255,0.55),0_4px_12px_-2px_rgba(126,34,206,0.4)] transition-transform duration-150 group-hover:scale-105">
                          <Play className="w-4 h-4 fill-current" />
                        </span>
                      </div>
                    </a>

                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span className="font-medium text-zinc-800">
                          {anim.platform}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {anim.duration}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {anim.year}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 text-balance">
                        {anim.title}
                      </h3>

                      <p className="text-sm text-zinc-600 leading-relaxed">
                        {anim.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                    <a
                      href={anim.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: accent.hex }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>Buka di {anim.platform}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingAnimation(anim);
                        setAnimModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Ubah Tautan</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionCrestDivider />

        {/* Akun Sosial */}
        <section
          id="sosial"
          className="bg-white"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-purple-700">
                  <span aria-hidden="true" className="w-4 h-[2px] bg-[#9333EA]" />
                  <span>Akun Sosial</span>
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                  Terhubung dan ikuti perjalanan berkarya saya.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingSocial(null);
                  setSocialModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-purple-900 bg-white border border-purple-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Akun</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {socialAccounts.map((item, idx) => {
                const isBlueCard = idx % 2 === 1;
                return (
                  <article
                    key={item.id}
                    className={`card-gradient-border p-6 rounded-2xl transition-all duration-200 flex flex-col justify-between gap-5 ${
                      isBlueCard
                        ? 'bg-[#F5F8FF]/90 hover:shadow-[0_14px_32px_-16px_rgba(37,99,235,0.22)]'
                        : 'bg-[#FAF7FF]/90 hover:shadow-[0_14px_32px_-16px_rgba(126,34,206,0.2)]'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        {renderSocialIcon(item.platform)}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingSocial(item);
                            setSocialModalOpen(true);
                          }}
                          className={`inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors cursor-pointer whitespace-nowrap ${
                            isBlueCard ? 'hover:text-blue-800' : 'hover:text-purple-800'
                          }`}
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Ubah</span>
                        </button>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display text-base font-semibold text-zinc-950">
                          {item.platform}
                        </h3>
                        <p className="font-mono text-xs text-zinc-500 truncate">
                          {item.handle}
                        </p>
                      </div>

                      <p className="text-xs text-zinc-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div
                      className={`pt-3 border-t ${
                        isBlueCard ? 'border-blue-200/60' : 'border-purple-200/60'
                      }`}
                    >
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: isBlueCard ? '#1D4ED8' : accent.hex }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <span>Kunjungi {item.platform}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Kontak Langsung & WhatsApp */}
        <section
          id="kontak"
          className="border-t border-blue-200/70 bg-gradient-to-b from-[#F5F8FF] to-[#FAF7FF]"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
            <div className="card-gradient-border relative overflow-hidden rounded-2xl bg-white p-8 md:p-12 space-y-8 shadow-[0_20px_50px_-24px_rgba(37,99,235,0.20)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-200/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-purple-200/30 blur-3xl"
              />
              <ContactInvitationGraphic />
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700">
                    <span
                      aria-hidden="true"
                      className="w-4 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#9333EA]"
                    />
                    <span>Kontak Langsung · {profile.availability}</span>
                  </p>
                  <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                    Hubungi saya lewat WhatsApp atau kirim ringkasan proyek Anda.
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Halo ${profile.name}, saya tertarik untuk berdiskusi mengenai proyek ilustrasi/desain/animasi.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleOpenContact()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-b from-[#A855F7] via-[#7E22CE] to-[#581C87] hover:from-[#B66CF9] hover:via-[#8B2CE0] hover:to-[#6B21A8] border border-purple-300/40 shadow-[inset_0_2px_6px_rgba(243,232,255,0.55),0_4px_14px_-2px_rgba(126,34,206,0.35)] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Jadwalkan Diskusi</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative pt-6 border-t border-blue-200/60 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#16A34A] text-white shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-emerald-800">
                        WhatsApp
                      </p>
                      <p className="font-mono text-base font-semibold text-zinc-950 truncate">
                        {WHATSAPP_DISPLAY}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyWa}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-800 bg-white border border-emerald-200 rounded-lg hover:bg-emerald-100/60 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {waCopied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{waCopied ? 'Nomor Tersalin' : 'Salin Nomor'}</span>
                  </button>
                </div>

                <div className="card-gradient-border p-5 rounded-xl bg-[#F4F8FF]/90 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-700">
                      Email Langsung
                    </p>
                    <p className="font-mono text-sm font-medium text-zinc-950 truncate">
                      {profile.email}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-900 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {emailCopied ? (
                      <Check className="w-3.5 h-3.5 text-blue-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{emailCopied ? 'Email Tersalin' : 'Salin Email'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-blue-200/70 bg-[#FAFBFD]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-8 w-10 rounded-md border border-blue-200/80 bg-white overflow-hidden shrink-0">
              <img
                src="./assets/aistudio/Untitled487_20261129155114_0aa828af.png"
                alt={`Logo ${profile.name}`}
                className="h-full w-full object-contain scale-[1.45]"
              />
            </span>
            <p>
              © {new Date().getFullYear()} {profile.name} · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-medium hover:text-emerald-800 transition-colors whitespace-nowrap"
            >
              WhatsApp
            </a>
            {socialAccounts.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-700 transition-colors whitespace-nowrap"
              >
                {item.platform}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="text-blue-700 font-medium hover:text-blue-950 underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Sesuaikan Profil
            </button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#581C87] via-[#2563EB] to-[#38BDF8]"
        />
      </footer>

      <GalleryLightboxModal
        work={activeWork}
        currentIndex={activeWorkIndex}
        totalCount={lightboxList.length}
        accent={accent}
        onClose={() => setActiveWorkId(null)}
        onPrev={handlePrevWork}
        onNext={handleNextWork}
        onDeleteCustom={handleDeleteLightboxItem}
      />

      <AddArtworkModal
        isOpen={addArtworkOpen}
        accent={accent}
        onAdd={handleAddArtwork}
        onClose={() => setAddArtworkOpen(false)}
      />

      <AddGalleryWorkModal
        isOpen={addTaskOpen}
        accent={accent}
        defaultSubject={defaultTaskSubject}
        onAdd={handleAddAssignment}
        onClose={() => setAddTaskOpen(false)}
      />

      <AnimationLinkModal
        isOpen={animModalOpen}
        editingItem={editingAnimation}
        onSave={handleSaveAnimation}
        onDelete={handleDeleteAnimation}
        onClose={() => {
          setAnimModalOpen(false);
          setEditingAnimation(null);
        }}
      />

      <ContactModal
        isOpen={contactOpen}
        email={profile.email}
        brandName={profile.name}
        initialSubject={contactInitialSubject}
        accent={accent}
        onClose={() => setContactOpen(false)}
      />

      <CustomizeProfileModal
        isOpen={customizeOpen}
        profile={profile}
        onSave={(updated) => setProfile(updated)}
        onReset={() => setProfile(DEFAULT_PROFILE)}
        onClose={() => setCustomizeOpen(false)}
      />

      <SocialAccountModal
        isOpen={socialModalOpen}
        editingItem={editingSocial}
        onSave={handleSaveSocial}
        onDelete={handleDeleteSocial}
        onClose={() => {
          setSocialModalOpen(false);
          setEditingSocial(null);
        }}
      />
    </div>
  );
}
